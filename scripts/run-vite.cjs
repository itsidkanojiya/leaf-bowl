/**
 * Runs Vite by calling Node directly (no node_modules/.bin wrapper).
 * Use this when the project path contains "&" so npm's .cmd doesn't break.
 * No subst drive — runs from the real path so the browser gets correct URLs.
 */
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
const args = process.argv.slice(2);

const child = spawn(process.execPath, [viteBin, ...args], {
  stdio: 'inherit',
  cwd: projectRoot,
  shell: false,
});

child.on('exit', (code) => process.exit(code ?? 0));
