import { PassportDetailsController as details } from "./controllers/details.js";
import { RootController as root } from "./controllers/root.js";
import { ValidateController as validate } from "./controllers/validate.js";

export const steps = {
  "/": {
    resetJourney: true,
    entryPoint: true,
    skip: true,
    controller: root,
    next: "details"
  },
  "/details": {
    fields: [
      "passportNumber",
      "surname",
      "firstName",
      "middleNames",
      "dateOfBirth",
      "expiryDate"
    ],
    controller: details,
    next: "validate"
  },
  "/prove-another-way": {
    prereqs: ["/"],
    skip: true,
    next: "/oauth2/callback"
  },
  "/validate": {
    controller: validate,
    skip: true,
    next: [
      {
        field: "showRetryMessage",
        op: "===",
        value: true,
        next: "/details"
      },
      "/oauth2/callback"
    ]
  }
};
