import { Given } from "@cucumber/cucumber";
import { RelyingPartyPage } from "../../pages/wiremock_pages/index.js";

Given(/^(.*) has started the Passport Journey$/, async function (name) {
  this.user = this.allUsers[name];
  const rpPage = new RelyingPartyPage(this.page);

  await rpPage.goto();
});

Given(
  "they have provided their details",
  { timeout: 10 * 1000 },
  async function () {}
);
