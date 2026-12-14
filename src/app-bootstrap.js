import path from "node:path";
import { appSetup } from "@govuk-one-login/di-ipv-cri-common-express/bootstrap/index.js";
import { setProtocolHeader } from "@govuk-one-login/di-ipv-cri-common-express/lib/headers.js";
import { getRedisConfig } from "@govuk-one-login/di-ipv-cri-common-express/lib/redis.js";
import { setI18n } from "@govuk-one-login/di-ipv-cri-common-express/lib/i18next/index.js";
import {
  getHelmetConfig,
  locals,
  localsMiddleware,
  settings
} from "@govuk-one-login/frontend-ui";
import { frontendVitalSignsInitFromApp } from "@govuk-one-login/frontend-vital-signs";
import appConfig from "./lib/config.js";
import { appSettings } from "./lib/settings.js";
import { sessionConfig } from "./session-config.js";
import { overloadProtectionConfig } from "./overload-protection-config.js";
import { routerConfig } from "./router.js";

const { API, APP } = appConfig;

export const createApp = async () => {
  const { app, router } = await appSetup({
    config: { APP_ROOT: import.meta.dirname },
    port: false,
    session: sessionConfig.createSessionConfig(),
    helmet: getHelmetConfig(),
    redis: sessionConfig.isDynamo() ? false : getRedisConfig(),
    publicDirs: ["../dist/public"],
    views: [path.resolve("node_modules/@govuk-one-login/"), "views"],
    middlewareSetupFn: (app) => {
      frontendVitalSignsInitFromApp(app, {
        interval: 60000,
        logLevel: "info",
        metrics: [
          "requestsPerSecond",
          "avgResponseTime",
          "maxConcurrentConnections",
          "eventLoopDelay",
          "eventLoopUtilization"
        ],
        staticPaths: [
          /^\/assets\/.*/,
          "/ga4-assets",
          "/javascript",
          "/javascripts",
          "/images",
          "/stylesheets"
        ]
      });
      app.use(setProtocolHeader);
      setI18n({
        router: app,
        config: {
          secure: true,
          cookieDomain: APP.GTM.ANALYTICS_COOKIE_DOMAIN
        }
      });
      app.use(localsMiddleware(app, app.get("nunjucks")));
      app.use(locals.getLanguageToggle);
    },
    overloadProtection: overloadProtectionConfig()
  });

  app.get("nunjucks").addGlobal("getContext", function () {
    return {
      keys: Object.keys(this.ctx),
      ctx: this.ctx.ctx
    };
  });

  appSettings.setAPIConfig({
    app,
    baseUrl: API.BASE_URL,
    sessionPath: API.PATHS.SESSION,
    authorizationPath: API.PATHS.AUTHORIZATION
  });

  appSettings.setOAuthPaths({ app, entryPointPath: APP.PATHS.PASSPORT });

  settings.setGTM({
    app,
    ga4ContainerId: APP.GTM.GA4_ID,
    analyticsCookieDomain: APP.GTM.ANALYTICS_COOKIE_DOMAIN,
    ga4Enabled: APP.GTM.GA4_ENABLED,
    ga4PageViewEnabled: APP.GTM.GA4_PAGE_VIEW_ENABLED,
    ga4FormResponseEnabled: APP.GTM.GA4_FORM_RESPONSE_ENABLED,
    ga4FormErrorEnabled: APP.GTM.GA4_FORM_ERROR_ENABLED,
    ga4FormChangeEnabled: APP.GTM.GA4_FORM_CHANGE_ENABLED,
    ga4NavigationEnabled: APP.GTM.GA4_NAVIGATION_ENABLED,
    ga4SelectContentEnabled: APP.GTM.GA4_SELECT_CONTENT_ENABLED,
    analyticsDataSensitive: APP.GTM.ANALYTICS_DATA_SENSITIVE
  });

  settings.setDeviceIntelligence({
    app,
    deviceIntelligenceEnabled: APP.DEVICE_INTELLIGENCE_ENABLED,
    deviceIntelligenceDomain: APP.DEVICE_INTELLIGENCE_DOMAIN
  });

  settings.setLanguageToggle({
    app,
    showLanguageToggle: !APP.LANGUAGE_TOGGLE_DISABLED
  });

  routerConfig.configureRouter(router);

  return { app, router };
};
