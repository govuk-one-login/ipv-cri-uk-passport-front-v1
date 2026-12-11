import Controller from "hmpo-form-wizard/lib/controller/index.js";
import appConfig from "../../../lib/config.js";
import { createPersonalDataHeaders } from "@govuk-one-login/frontend-passthrough-headers";
import LOGGER, { logError } from "../../../utils/logger.js";

const {
  API: {
    BASE_URL,
    PATHS: { CHECK }
  }
} = appConfig;

export class ValidateController extends Controller {
  async saveValues(req, res, callback) {
    const firstName = req.sessionModel.get("firstName");
    const middleNames = req.sessionModel.get("middleNames");
    const forenames =
      middleNames === ""
        ? firstName.split(" ")
        : firstName.split(" ").concat(middleNames.split(" "));
    const attributes = {
      passportNumber: req.sessionModel.get("passportNumber"),
      surname: req.sessionModel.get("surname"),
      forenames: forenames,
      dateOfBirth: req.sessionModel.get("dateOfBirth"),
      expiryDate: req.sessionModel.get("expiryDate")
    };

    try {
      const headers = {
        session_id: req.session.tokenId,
        ...createPersonalDataHeaders(`${BASE_URL}${CHECK}`, req)
      };

      LOGGER.info("validate: calling check-passport lambda");

      const checkPassportResponse = await req.customFetch(CHECK, {
        method: "POST",
        jsonBody: attributes,
        headers,
        timeoutMs: 30_000 // keep this shorter than the progress button timeout (see views/passport/details.html)
      });
      const body = await checkPassportResponse.json();

      if (body?.result === "retry") {
        req.sessionModel.set("showRetryMessage", true);
        LOGGER.info("validate: passport retry");
      } else {
        req.session.authParams.redirect_uri = body.redirect_uri;
        req.session.authParams.state = body.state;
        LOGGER.info("validate: redirecting user to callback");
      }

      callback();
    } catch (err) {
      logError(req, err, { message: "validate: request failed" });
      callback(err);
    }
  }
}
