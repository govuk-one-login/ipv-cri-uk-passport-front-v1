import path from "node:path";
import esmock from "esmock";
import * as commonExpressI18n from "@govuk-one-login/di-ipv-cri-common-express/lib/i18next/index.js";
import * as frontendUi from "@govuk-one-login/frontend-ui";
import * as configModule from "./lib/config.js";

const { appConfig: config } = configModule;

describe("createApp", () => {
  const sandbox = sinon.createSandbox();

  let app;
  let router;
  let nunjucks;
  let appSetup;
  let setI18n;
  let localsMiddleware;
  let settings;
  let routerConfig;
  let createApp;

  beforeEach(async () => {
    nunjucks = { addGlobal: sandbox.stub() };
    app = {
      set: sandbox.stub(),
      use: sandbox.stub(),
      get: sandbox.stub().returns(nunjucks)
    };
    router = { use: sandbox.stub() };
    appSetup = sandbox.stub().callsFake(async ({ middlewareSetupFn }) => {
      middlewareSetupFn(app);
      return { app, router };
    });
    setI18n = sandbox.spy(commonExpressI18n.setI18n);
    localsMiddleware = sandbox.spy(frontendUi.localsMiddleware);
    settings = {
      setGTM: sandbox.stub(),
      setDeviceIntelligence: sandbox.stub(),
      setLanguageToggle: sandbox.stub()
    };
    routerConfig = { configureRouter: sandbox.stub() };

    ({ createApp } = await esmock("./app-bootstrap.js", {
      "@govuk-one-login/di-ipv-cri-common-express/bootstrap/index.js": {
        appSetup
      },
      "@govuk-one-login/di-ipv-cri-common-express/lib/i18next/index.js": {
        ...commonExpressI18n,
        setI18n
      },
      "@govuk-one-login/frontend-ui": {
        ...frontendUi,
        localsMiddleware,
        settings
      },
      "./lib/config.js": configModule,
      "./router.js": { routerConfig }
    }));
  });

  afterEach(() => {
    sandbox.restore();
  });

  it("returns the app and router from common express", async () => {
    expect(await createApp()).to.deep.equal({ app, router });
  });

  it("passes the application config to common express", async () => {
    await createApp();

    expect(appSetup).to.have.been.calledOnce;
    expect(appSetup).to.have.been.calledWith(
      sinon.match({
        config: { APP_ROOT: import.meta.dirname },
        port: false,
        session: sinon.match({ cookieName: "service_session" }),
        helmet: sinon.match({ contentSecurityPolicy: sinon.match.object }),
        redis: false,
        publicDirs: ["../dist/public"],
        views: [path.resolve("node_modules/@govuk-one-login/"), "views"],
        middlewareSetupFn: sinon.match.func,
        overloadProtection: sinon.match.object
      })
    );
  });

  it("sets API and OAuth config", async () => {
    await createApp();

    expect(app.set).to.have.been.calledWith(
      "API.BASE_URL",
      "http://localhost:5007"
    );
    expect(app.set).to.have.been.calledWith("API.PATHS.SESSION", "/session");
    expect(app.set).to.have.been.calledWith(
      "API.PATHS.AUTHORIZATION",
      "/authorization"
    );
    expect(app.set).to.have.been.calledWith("APP.PATHS.ENTRYPOINT", "/");
  });

  it("sets GTM config", async () => {
    const { GTM } = config.APP;
    const originalGtm = { ...GTM };

    Object.keys(GTM).forEach((key) => (GTM[key] = key));

    try {
      await createApp();
    } finally {
      Object.assign(GTM, originalGtm);
    }

    expect(settings.setGTM).to.have.been.calledWith({
      app,
      ga4ContainerId: "GA4_ID",
      analyticsCookieDomain: "ANALYTICS_COOKIE_DOMAIN",
      ga4Enabled: "GA4_ENABLED",
      ga4PageViewEnabled: "GA4_PAGE_VIEW_ENABLED",
      ga4FormResponseEnabled: "GA4_FORM_RESPONSE_ENABLED",
      ga4FormErrorEnabled: "GA4_FORM_ERROR_ENABLED",
      ga4FormChangeEnabled: "GA4_FORM_CHANGE_ENABLED",
      ga4NavigationEnabled: "GA4_NAVIGATION_ENABLED",
      ga4SelectContentEnabled: "GA4_SELECT_CONTENT_ENABLED",
      analyticsDataSensitive: "ANALYTICS_DATA_SENSITIVE"
    });
  });

  it("sets Device Intelligence config", async () => {
    await createApp();

    expect(settings.setDeviceIntelligence).to.have.been.calledWith({
      app,
      deviceIntelligenceEnabled: config.APP.DEVICE_INTELLIGENCE_ENABLED,
      deviceIntelligenceDomain: config.APP.DEVICE_INTELLIGENCE_DOMAIN
    });
  });

  it("shows the Language Toggle unless it is disabled", async () => {
    await createApp();

    expect(settings.setLanguageToggle).to.have.been.calledWith({
      app,
      showLanguageToggle: !config.APP.LANGUAGE_TOGGLE_DISABLED
    });
  });

  it("adds the getContext nunjucks global", async () => {
    await createApp();

    expect(nunjucks.addGlobal).to.have.been.calledWith(
      "getContext",
      sinon.match.func
    );
  });

  it("registers the routes on the router", async () => {
    await createApp();

    expect(routerConfig.configureRouter).to.have.been.calledWith(router);
  });

  describe("middlewareSetupFn", () => {
    it("sets up i18next at app level", async () => {
      const { GTM } = config.APP;
      const originalCookieDomain = GTM.ANALYTICS_COOKIE_DOMAIN;
      GTM.ANALYTICS_COOKIE_DOMAIN = "cookie.domain.test";

      try {
        await createApp();
      } finally {
        GTM.ANALYTICS_COOKIE_DOMAIN = originalCookieDomain;
      }

      expect(setI18n).to.have.been.calledWith({
        router: app,
        config: { secure: true, cookieDomain: "cookie.domain.test" }
      });
    });

    it("sets up frontend-ui locals after i18next", async () => {
      await createApp();

      expect(localsMiddleware).to.have.been.calledWith(app, nunjucks);

      const localsCall = app.use.withArgs(
        localsMiddleware.firstCall.returnValue
      );

      expect(localsCall).to.have.been.called;
      expect(setI18n).to.have.been.calledBefore(localsCall);
    });

    it("sets language toggle locals after i18next", async () => {
      await createApp();

      const toggleCall = app.use.withArgs(frontendUi.locals.getLanguageToggle);

      expect(toggleCall).to.have.been.called;
      expect(setI18n).to.have.been.calledBefore(toggleCall);
    });
  });
});
