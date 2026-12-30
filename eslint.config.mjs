export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/bundle.js",
      "references/source/src/draw.ts",
    ],
  },
  {
    files: ["studio/assets/lib/**/*.js", "studio/assets/lib/**/*.mjs"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "off",
    },
  },
];
