import { setScenarioHeader } from "@govuk-one-login/di-ipv-cri-common-express/lib/scenario-headers.js";
import { customFetchMiddleware } from "@govuk-one-login/di-ipv-cri-common-express/lib/custom-fetch.js";
import { oauth2Router } from "@govuk-one-login/di-ipv-cri-common-express/routes/oauth2/index.js";
import { redirectAsErrorToCallback } from "@govuk-one-login/di-ipv-cri-common-express/lib/error-handling.js";
import {
  frontendUiMiddlewareIdentityBypass,
  locals
} from "@govuk-one-login/frontend-ui";
import wizard from "hmpo-form-wizard";
import { steps } from "./app/passport/steps.js";
import { fields } from "./app/passport/fields.js";

export const routerConfig = {
  configureRouter: (router) => {
    router.use(locals.getGTM);
    router.use(frontendUiMiddlewareIdentityBypass);
    router.use(locals.getDeviceIntelligence);
    router.use(setScenarioHeader);
    router.use(customFetchMiddleware);

    router.use("/oauth2", oauth2Router);

    const wizardOptions = {
      name: "cri-uk-passport-front",
      journeyName: "passport",
      templatePath: "passport"
    };

    router.use(wizard(steps, fields, wizardOptions));

    router.use(redirectAsErrorToCallback);

    return router;
  }
};
