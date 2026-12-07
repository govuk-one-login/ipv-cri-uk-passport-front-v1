import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");

try {
  process.loadEnvFile(path.join(repoRoot, ".env"));
  console.log(`🚨 local .env loaded: ${path.join(repoRoot, ".env")}`);
} catch {}

const DEFAULT_TIMEOUT = 60 * 1000;
const PROGRESS = "progress";

const commonSupport = ["./test/browser/support/**/*.js"];
const commonWiremockSteps = [
  "./test/browser/step_definitions/wiremock_steps/**/*.js"
];
const commonStubSteps = ["./test/browser/step_definitions/stub_steps/**/*.js"];

const makeReportPath = (name) =>
  path.relative(process.cwd(), path.join(repoRoot, "reports", name));

export const core_stub = {
  paths: ["./test/browser/features/stub_features/**/*.feature"],
  import: ["./test/browser/support/setup.js", ...commonStubSteps],
  format: [
    PROGRESS,
    `json:${makeReportPath("cucumber-stub-report.json")}`,
    `html:${makeReportPath("stub-index.html")}`
  ],
  timeout: DEFAULT_TIMEOUT
};

export const wiremock_tests = {
  paths: ["./test/browser/features/wiremock_features/**/*.feature"],
  import: [
    ...commonSupport,
    ...commonWiremockSteps,
    "./test/browser/local-app.js"
  ],
  format: [
    PROGRESS,
    `json:${makeReportPath("cucumber-wiremock-report.json")}`,
    `html:${makeReportPath("wiremock-index.html")}`
  ],
  timeout: DEFAULT_TIMEOUT
};

export default {
  paths: [
    "./test/browser/features/wiremock_features/**/*.feature",
    "./test/browser/features/stub_features/**/*.feature"
  ],
  import: [...commonSupport, ...commonWiremockSteps, ...commonStubSteps],
  format: [
    PROGRESS,
    `json:${makeReportPath("cucumber-report.json")}`,
    `html:${makeReportPath("index.html")}`
  ],
  timeout: DEFAULT_TIMEOUT
};
