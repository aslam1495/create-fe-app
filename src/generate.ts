import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

export type Framework = "react" | "next";

interface GeneratePackageJsonOptions {
  projectName: string;
  framework: Framework;
  destDir: string;
}


const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function copyTemplate(templateDir: string, destDir: string) {
    const srcPath = path.join(__dirname,'..', templateDir)
    const destPath = path.join(process.cwd(), destDir)
    await fs.copy(srcPath, destPath);  
}

async function generatePackageJson({
  projectName,
  framework,
  destDir,
}: GeneratePackageJsonOptions): Promise<void> {
  const packageJson = {
    name: projectName,
    private: true,
    version: "0.0.0",
    type: "module",
    scripts: getScripts(framework),
    dependencies: getDependencies(framework),
    devDependencies: getDevDependencies(framework),
  };

  const packageJsonPath = path.join(process.cwd(), destDir, "package.json");

  await fs.writeJson(packageJsonPath, packageJson, {
    spaces: 2,  
  });
}

function getScripts(framework: Framework) {
  if (framework === "next") {
    return {
      dev: "next dev",
      build: "next build",
      start: "next start",
      lint: "next lint",
    };
  }

  return {
    dev: "vite",
    build: "tsc && vite build",
    preview: "vite preview",
    lint: "eslint .",
  };
}

function getDependencies(framework: Framework) {
  if (framework === "next") {
    return {
      next: "^15.0.0",
      react: "^18.3.1",
      "react-dom": "^18.3.1",
    };
  }

  return {
    react: "^18.3.1",
    "react-dom": "^18.3.1",
  };
}

function getDevDependencies(framework: Framework) {
  if (framework === "next") {
    return {
      typescript: "^5.6.0",
      "@types/node": "^22.7.0",
      "@types/react": "^18.3.3",
      "@types/react-dom": "^18.3.0",
      eslint: "^9.0.0",
      "eslint-config-next": "^15.0.0",
    };
  }

  return {
    typescript: "^5.6.0",
    vite: "^5.4.0",
    "@vitejs/plugin-react": "^4.3.1",
    "@types/node": "^22.7.0",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    eslint: "^9.0.0",
    "@eslint/js": "^9.9.0",
    globals: "^15.9.0",
    "typescript-eslint": "^8.3.0",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
  };
}

export { generatePackageJson, copyTemplate };