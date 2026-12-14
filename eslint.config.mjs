import globals from "globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all
});

export default [
  {
    ignores: [
      "**/dist",
      "**/*.cjs",
      "reports/**/*",
      "coverage/**/*"
    ]
  },
  {
    languageOptions: {
      ecmaVersion: 2025,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.mocha,
        ...globals.browser,
        sinon: true,
        expect: true,
        setupDefaultMocks: true,
        axe: true
      }
    }
  },
  ...compat.extends("eslint:recommended", "prettier"),
  {
    rules: {
      "global-require": 0,
      "no-console": 2,
      "comma-dangle": 0,

      "padding-line-between-statements": [
        "error",
        {
          blankLine: "any",
          prev: "*",
          next: "*"
        }
      ]
    }
  },
  {
    files: ["src/app.js"],
    rules: {
      "no-console": "off"
    }
  },
  {
    files: ["test/browser/**/*"],
    rules: {
      "no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          varsIgnorePattern: "Given|And|When|Then"
        }
      ]
    }
  },
  {
    files: ["test/**/*"],
    rules: {
      "no-console": "off",
      "no-empty": "off",
      "no-empty-pattern": "off",
      "no-unsafe-optional-chaining": "warn",
      "no-restricted-imports": "off"
    }
  }
];
