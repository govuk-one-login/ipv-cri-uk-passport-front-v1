import "express";
import "express-async-errors";
import appConfig from "./lib/config.js";
import { createApp } from "./app-bootstrap.js";

const { PORT } = appConfig;
const { arch, platform, version } = process;

const banner = String.raw`
  ________  ____  __   ______  _______
 / ___/ _ \/  _/ / /  /  _/  |/  / __/
/ /__/ , _// /  / /___/ // /|_/ / _/
\___/_/|_/___/ /____/___/_/__/_/___/_  ____  ___  ______
 / / / / //_/ / _ \\/ _ | / __/ __/ _ \/ __ \/ _ \/_  __/
/ /_/ / ,<   / ___/ __ |_\ \_\ \/ ___/ /_/ / , _/ / /
\____/_/|_| /_/  /_/ |_/___/___/_/   \____/_/|_| /_/

================ START =======================
PLATFORM: ${platform}/${arch}
NODE_ENV: ${process.env.NODE_ENV}, ${version}
PORT: ${PORT}
==============================================`;
console.log(banner);

const { app } = await createApp();

/* Server configuration */
const server = app.listen(PORT);

// AWS recommends the keep-alive duration of the target is longer than the idle timeout value of the load balancer (default 60s)
// to prevent possible 502 errors where the target connection has already been closed
// https://docs.aws.amazon.com/elast
server.keepAliveTimeout = 65000;

// Handles graceful shutdown of the NODE service, so that if the container is killed by a SIGTERM, it finishes processing existing connections before the server shuts down.
let serverAlreadyExiting = false;
let exitCode = 0;
const MAX_EXIT_WAIT = 30000;
process.on("SIGTERM", () => {
  if (serverAlreadyExiting) {
    console.log("SIGTERM signal received: Server close already called");
    return;
  }
  serverAlreadyExiting = true;

  console.log("SIGTERM signal received: closing HTTP server");

  // Stop accepting new connections
  server.close((err) => {
    if (err) {
      console.log(
        `Error while calling server.close() occurred: ${err.message}`
      );

      exitCode = 1;
    } else {
      console.log("HTTP server closed");
    }
  });

  // There maybe active timers in the event loop preventing a clean exit.
  // Give remaining active connections some time to compelte
  // Then exit, this also closes any connection with keep-alive set
  setTimeout(() => {
    console.log(`Waiting ${MAX_EXIT_WAIT}ms for before exiting fully`);

    // Close any active connections that have not closed (KeepAlives/Idle etc)
    server.closeAllConnections();

    console.log(`Calling process exit ${exitCode}`);
    process.exit(exitCode);
  }, MAX_EXIT_WAIT);
});
