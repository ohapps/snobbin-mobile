// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // Screens load their data in an effect when they open; flag it, don't fail.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  }
]);
