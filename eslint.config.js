// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // Disable import rules that have issues with native bindings
    rules: {
      "import/no-unresolved": "off",
      "import/namespace": "off",
      "import/no-duplicates": "off",
      "react/no-unescaped-entities": "off",
    },
  },
]);
