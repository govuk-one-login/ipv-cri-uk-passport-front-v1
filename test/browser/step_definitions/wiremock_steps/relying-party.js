import { Then } from "@cucumber/cucumber";
import { RelyingPartyPage } from "../../pages/wiremock_pages/index.js";
import { expect } from "chai";

Then("they should be redirected as a success", function () {
  const rpPage = new RelyingPartyPage(this.page);

  expect(rpPage.isRelyingPartyServer()).to.be.true;
});

Then("they should be redirected as an error", function () {
  const rpPage = new RelyingPartyPage(this.page);

  expect(rpPage.isRelyingPartyServer()).to.be.true;

  expect(rpPage.hasErrorQueryParams()).to.be.true;
});
