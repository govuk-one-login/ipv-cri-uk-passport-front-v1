import LOGGER from "../../../utils/logger.js";
import Controller from "hmpo-form-wizard/lib/controller/index.js";

import hmpoComponents from "hmpo-components";
const { mixins } = hmpoComponents;

const DateControllerMixin = mixins.Date;
const DateController = DateControllerMixin(Controller);

export class PassportDetailsController extends DateController {
  _padYear(value, offset) {
    LOGGER.info(`offset value of ${offset} ignored as no padding is applied`);
    return value;
  }
  async saveValues(req, res, callback) {
    super.saveValues(req, res, () => {
      req.sessionModel.set("showRetryMessage", false);
      callback();
    });
  }
}
