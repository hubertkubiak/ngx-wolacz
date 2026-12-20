// Copies the repository README and LICENSE into the built package.
import { copyFileSync } from 'node:fs';

for (const file of ['README.md', 'LICENSE']) {
  copyFileSync(file, `dist/ngx-wolacz/${file}`);
}
console.log('Copied README.md and LICENSE to dist/ngx-wolacz');
