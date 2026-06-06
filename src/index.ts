import { cancel, group, intro, outro, select, spinner, text } from "@clack/prompts";
import { copyTemplate, generatePackageJson, type Framework } from "./generate";
import fs from 'fs-extra'
import path from 'path'


const main = async () => {
    
intro('Hello from create-fe-app');

const account = await group({
  projectName: () =>
    text({
      message: "What is your project name?",
      validate: (value) => {
        if (
          !value ||
          !/^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/.test(value)
        ) {
          return 'Please enter a valid npm package name';
        }

        return;
      },
    }), 
  framework: () => select({
    message: 'Pick a framework',
    options: [
      { value: 'next', label: 'Next.js', hint: 'React framework' },
      { value: 'react', label: 'React JS', hint: 'JS Library' },
    ],
  })
},
{
    onCancel: () => {
        cancel('Operation cancelled!');
        process.exit(0);
    }
});

const destPath = path.join(process.cwd(), account.projectName)
const exists = await fs.pathExists(destPath)
if (exists) {
  cancel(`Directory "${account.projectName}" already exists`)
  process.exit(1)
}

const s = spinner();
s.start('Generating Project...');
try {
  console.log('copying bse...');
 await copyTemplate('templates/base', account.projectName);
 console.log('copying dest');
 await copyTemplate(`templates/${account.framework}`, account.projectName);
 await generatePackageJson({
  projectName: account.projectName,
  framework:account.framework as Framework,
  destDir: account.projectName
 });
  s.stop('Project generation completed!');
} catch (error) { 
  s.stop('Something went wrong.')
  cancel(error instanceof Error ? error.message : 'Unknown error occurred')
  process.exit(1);
}

outro(`Done! Now run:\n\n  cd ${account.projectName}\n  npm install\n  npm run dev`)
};

main();