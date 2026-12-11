const booleanEnv = (name, defaultValue) =>
  process.env[name] ? process.env[name] === "true" : defaultValue;

export const appConfig = {
  API: {
    BASE_URL: process.env.API_BASE_URL || "http://localhost:5007",
    PATHS: {
      SESSION: "/session",
      CHECK: "/check-passport",
      AUTHORIZATION: "/authorization"
    }
  },
  APP: {
    PATHS: {
      PASSPORT: "/"
    },
    GTM: {
      GA4_ID: process.env.GOOGLE_ANALYTICS_4_GTM_CONTAINER_ID || "GTM-XXXXXXX",
      ANALYTICS_COOKIE_DOMAIN: process.env.FRONTEND_DOMAIN || "localhost",
      GA4_ENABLED: booleanEnv("GA4_ENABLED", true),
      ANALYTICS_DATA_SENSITIVE: booleanEnv("ANALYTICS_DATA_SENSITIVE", true), // Redacts all form response data, defaulted to `true`. Only to be set to `false` if a journey section contains no PII in none text based form controls
      GA4_PAGE_VIEW_ENABLED: booleanEnv("GA4_PAGE_VIEW_ENABLED", true),
      GA4_FORM_RESPONSE_ENABLED: booleanEnv("GA4_FORM_RESPONSE_ENABLED", true),
      GA4_FORM_ERROR_ENABLED: booleanEnv("GA4_FORM_ERROR_ENABLED", true),
      GA4_FORM_CHANGE_ENABLED: booleanEnv("GA4_FORM_CHANGE_ENABLED", true),
      GA4_NAVIGATION_ENABLED: booleanEnv("GA4_NAVIGATION_ENABLED", true),
      GA4_SELECT_CONTENT_ENABLED: booleanEnv("GA4_SELECT_CONTENT_ENABLED", true)
    },
    LANGUAGE_TOGGLE_DISABLED: booleanEnv("LANGUAGE_TOGGLE_DISABLED", false),
    DEVICE_INTELLIGENCE_ENABLED: booleanEnv(
      "DEVICE_INTELLIGENCE_ENABLED",
      false
    ),
    DEVICE_INTELLIGENCE_DOMAIN:
      process.env.DEVICE_INTELLIGENCE_DOMAIN || "localhost"
  },
  PORT: process.env.PORT || 5050,
  SESSION_SECRET: process.env.SESSION_SECRET,
  SESSION_TABLE_NAME: process.env.SESSION_TABLE_NAME,
  SESSION_TTL: process.env.SESSION_TTL || 7200000, // two hours in ms
  REDIS: {
    SESSION_URL: process.env.REDIS_SESSION_URL,
    PORT: process.env.REDIS_PORT || 6379
  }
};

export default appConfig;
