import pkg from "../../package.json" with { type: "json" };
import { getLogger } from "@govuk-one-login/di-ipv-cri-common-express/lib/logger.js";

export { logError } from "@govuk-one-login/di-ipv-cri-common-express/lib/logger.js";

const { name: packageName } = pkg;

const LOGGER = getLogger(packageName);

export default LOGGER;
