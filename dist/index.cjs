#!/usr/bin/env node
"use strict";

// src/index.ts
var import_prompts = require("@clack/prompts");
var main = async () => {
  (0, import_prompts.intro)("Hello from create-fe-app");
  const account = await (0, import_prompts.group)(
    {
      projectName: () => (0, import_prompts.text)({
        message: "What is your project name?",
        validate: (value) => {
          if (!value || !/^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/.test(value)) {
            return "Please enter a valid npm package name";
          }
          return;
        }
      })
    },
    {
      onCancel: () => {
        (0, import_prompts.cancel)("Operation cancelled!");
        process.exit(0);
      }
    }
  );
  console.log(account);
  (0, import_prompts.outro)("See you soon!");
};
main();
