import commonExpress from "@govuk-one-login/di-ipv-cri-common-express";
import { frontendUiMiddlewareIdentityBypass } from "@govuk-one-login/frontend-ui";
import wizard from "hmpo-form-wizard";
import { steps } from "./app/passport/steps.js";
import { fields } from "./app/passport/fields.js";

const { getGTM, getDeviceIntelligence } = commonExpress.lib.locals;
const setScenarioHeaders = commonExpress.lib.scenarioHeaders;
const { customFetchMiddleware } = commonExpress.lib.customFetch;

export const routerConfig = {
  configureRouter: (router) => {
    router.use(getGTM);
    router.use(frontendUiMiddlewareIdentityBypass);
    router.use(getDeviceIntelligence);
    router.use(setScenarioHeaders);
    router.use(customFetchMiddleware);

    router.use("/oauth2", commonExpress.routes.oauth2);

    const wizardOptions = {
      name: "cri-uk-passport-front",
      journeyName: "passport",
      templatePath: "passport"
    };

    router.use(wizard(steps, fields, wizardOptions));

    router.use(commonExpress.lib.errorHandling.redirectAsErrorToCallback);

    return router;
  }
};
