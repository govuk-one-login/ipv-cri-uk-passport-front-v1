import assert from "node:assert";

export class UniversalSteps {
  constructor(page, url) {
    this.page = page;
    this.url = url;
  }

  async waitForTextToAppear(text) {
    const header = await this.driver.getTitle();
    await this.driver.manage().setTimeouts({ implicit: 10000 });

    if (header.includes(text)) {
      assert.ok(this.driver.getTitle().includes(text));
    } else {
      assert.fail(
        "Page Title Does Not Match " +
          text +
          "But was " +
          this.Driver.getTitle()
      );
    }
  }

  async assertURLContains(expected) {
    const url = await this.driver.getCurrentUrl();
    assert.ok(url.contains(expected));
  }

  async changeLanguageTo(language) {
    let languageIsoCode = "en";
    if (language === "Welsh") {
      languageIsoCode = "cy";
    }
    await this.page.goto(this.page.url() + "?lng=" + languageIsoCode);
  }
}
