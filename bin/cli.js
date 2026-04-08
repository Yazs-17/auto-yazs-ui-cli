#!/usr/bin/env node

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import prompts from 'prompts';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cwd = process.cwd();

async function init() {
  console.log(chalk.blue('Yazs UI Project Initializer\n'));

  const response = await prompts([
    {
      type: 'text',
      name: 'projectName',
      message: 'Project name:',
      initial: 'yazs-ui-app'
    },
    {
      type: 'select',
      name: 'framework',
      message: 'Select a framework:',
      choices: [
        { title: 'Vanilla HTML/JS', value: 'html' },
        { title: 'Vue 3', value: 'vue' },
        { title: 'React', value: 'react' }
      ]
    }
  ]);

  if (!response.projectName || !response.framework) {
    console.log(chalk.red('Initialization cancelled.'));
    process.exit(1);
  }

  const { projectName, framework } = response;
  const targetDir = path.join(cwd, projectName);

  if (fs.existsSync(targetDir)) {
    console.log(chalk.red(`\nDirectory ${projectName} already exists!`));
    process.exit(1);
  }

  const templateDir = path.resolve(__dirname, '../templates', framework);

  console.log(chalk.gray(`\nScaffolding project in ${targetDir}...`));

  try {
    // Copy the entire template folder
    await fs.copy(templateDir, targetDir);

    // If package.json exists, update the name
    const pkgPath = path.join(targetDir, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = await fs.readJson(pkgPath);
      pkg.name = projectName;
      await fs.writeJson(pkgPath, pkg, { spaces: 2 });
    }

    console.log(chalk.green('\nDone. Now run:\n'));
    console.log(`  cd ${projectName}`);
    if (framework !== 'html') {
      console.log('  npm install');
      console.log('  npm run dev');
    }
    console.log();
  } catch (err) {
    console.error(chalk.red('\nError copying template:'), err);
  }
}

init().catch(err => {
  console.error(chalk.red(err));
  process.exit(1);
});
