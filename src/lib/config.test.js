describe("config", () => {
  const sandbox = sinon.createSandbox();

  let importCount = 0;

  const loadConfig = async (env) => {
    sandbox.replace(process, "env", env);
    const { appConfig } = await import(`./config.js?test=${importCount++}`);
    return appConfig;
  };

  const envWithout = (...names) => {
    const env = { ...process.env };
    names.forEach((name) => delete env[name]);
    return env;
  };

  afterEach(() => sandbox.restore());

  describe("boolean env vars", () => {
    it("uses the default when unset", async () => {
      const { APP } = await loadConfig(
        envWithout("GA4_ENABLED", "DEVICE_INTELLIGENCE_ENABLED")
      );

      expect(APP.GTM.GA4_ENABLED).to.equal(true);
      expect(APP.DEVICE_INTELLIGENCE_ENABLED).to.equal(false);
    });

    it("uses the default when empty", async () => {
      const { APP } = await loadConfig({
        ...process.env,
        GA4_ENABLED: "",
        DEVICE_INTELLIGENCE_ENABLED: ""
      });

      expect(APP.GTM.GA4_ENABLED).to.equal(true);
      expect(APP.DEVICE_INTELLIGENCE_ENABLED).to.equal(false);
    });

    it('converts "true" and "false"', async () => {
      const { APP } = await loadConfig({
        ...process.env,
        GA4_ENABLED: "false",
        DEVICE_INTELLIGENCE_ENABLED: "true"
      });

      expect(APP.GTM.GA4_ENABLED).to.equal(false);
      expect(APP.DEVICE_INTELLIGENCE_ENABLED).to.equal(true);
    });

    it("leaves the language toggle enabled by default", async () => {
      const { APP } = await loadConfig(envWithout("LANGUAGE_TOGGLE_DISABLED"));

      expect(APP.LANGUAGE_TOGGLE_DISABLED).to.equal(false);
    });
  });
});
