#!/usr/bin/env node

// src/index.ts
import { cancel, group, intro, outro, text } from "@clack/prompts";
var main = async () => {
  intro("Hello from create-fe-app");
  const account = await group(
    {
      projectName: () => text({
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
        cancel("Operation cancelled!");
        process.exit(0);
      }
    }
  );
  console.log(account);
  outro("See you soon!");
};
main();
