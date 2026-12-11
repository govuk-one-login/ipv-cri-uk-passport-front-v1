import { Then } from "@cucumber/cucumber";
import { UniversalSteps } from "../../pages/wiremock-pages/index.js";

Then(
  /^I add a cookie to change the language to (.*)$/,
  { timeout: 2 * 5000 },
  async function (language) {
    const universalSteps = new UniversalSteps(this.page, this.page.url());
    await universalSteps.changeLanguageTo(language);
  }
);
