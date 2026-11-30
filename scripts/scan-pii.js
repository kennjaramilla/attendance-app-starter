// Fails if a mobile number or email appears in code, tests or logs. Synthetic data lives only in data/seed.js.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src', 'tests', 'scripts'];
const PATTERNS = [
  { name: 'PH mobile number', re: /\b09\d{9}\b/ },
  { name: 'email address', re: /[\w.+-]+@[\w-]+\.[\w.]+/ }
];

const files = [];
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
};
ROOTS.forEach(r => { try { walk(r); } catch {} });

let found = 0;
for (const file of files) {
  if (file === join('scripts', 'scan-pii.js')) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const { name, re } of PATTERNS) {
      if (re.test(line)) { console.log(`${file}:${i + 1}  ${name}`); found++; }
    }
  });
}
if (found) { console.log(`\n${found} possible personal data finding(s). Use data/seed.js for test data.`); process.exit(1); }
console.log('Personal data scan: 0 findings.');
