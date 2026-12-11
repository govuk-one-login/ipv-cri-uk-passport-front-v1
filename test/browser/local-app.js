import { BeforeAll, AfterAll } from "@cucumber/cucumber";
import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import PinoPretty from "pino-pretty";
import pinoPrettyConfig from "../../pino-pretty.config.cjs";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const MOCK_PORT = 8050;
const APP_PORT = 5050;
const STARTUP_TIMEOUT_MS = 60_000;
const POLL_INTERVAL_MS = 500;

process.env.API_BASE_URL = `http://127.0.0.1:${MOCK_PORT}`;

const processes = [];

const start = (command, args, env = {}, { prettyLogs = false } = {}) => {
  const child = spawn(command, args, {
    cwd: repoRoot,
    env: { ...process.env, ...env },
    stdio: ["inherit", prettyLogs ? "pipe" : "inherit", "inherit"],
    detached: true
  });
  if (prettyLogs) {
    child.stdout.pipe(PinoPretty(pinoPrettyConfig));
  }
  processes.push(child);
};

const waitForPort = (port) =>
  new Promise((resolve, reject) => {
    const deadline = Date.now() + STARTUP_TIMEOUT_MS;

    const attempt = () => {
      if (Date.now() > deadline) {
        return reject(new Error(`Timed out waiting for port ${port}`));
      }
      const socket = net.createConnection(port, "127.0.0.1");
      socket.on("connect", () => {
        socket.destroy();
        resolve();
      });
      socket.on("error", () => {
        socket.destroy();
        setTimeout(attempt, POLL_INTERVAL_MS);
      });
    };

    attempt();
  });

BeforeAll({ timeout: STARTUP_TIMEOUT_MS }, async function () {
  start("npx", [
    "wiremock",
    "--port",
    String(MOCK_PORT),
    "--root-dir",
    "test/mocks"
  ]);
  start(
    "node",
    ["src/app.js"],
    {
      PORT: String(APP_PORT),
      NODE_ENV: "development",
      DEVICE_INTELLIGENCE_ENABLED: "true"
    },
    { prettyLogs: true }
  );

  await Promise.all([waitForPort(MOCK_PORT), waitForPort(APP_PORT)]);
});

const stop = () => {
  while (processes.length > 0) {
    const child = processes.pop();
    try {
      process.kill(-child.pid, "SIGKILL");
    } catch {
      // already exited
    }
  }
};

process.on("exit", stop);
process.on("SIGINT", () => process.exit(130));
process.on("SIGTERM", () => process.exit(143));

AfterAll(stop);
