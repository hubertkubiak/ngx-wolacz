// Publishes dist/ngx-wolacz when its version is not on npm yet, then tags it for Changesets.
// Used by `npm run release` in the release workflow (npm trusted publishing, no token).
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const run = (command) => execSync(command, { stdio: 'inherit' });
const { name, version } = JSON.parse(readFileSync('projects/ngx-wolacz/package.json', 'utf8'));

let published = false;
try {
  published =
    execSync(`npm view ${name}@${version} version`, { stdio: 'pipe' }).toString().trim() ===
    version;
} catch {
  // npm view exits with an error when the version does not exist
}

if (published) {
  console.log(`${name}@${version} is already on npm — nothing to publish.`);
} else {
  run('npm run build');
  run('npm test');
  run('npm publish ./dist/ngx-wolacz');
  // Prints "New tag: ngx-wolacz@x.y.z", which changesets/action uses to push tags and create a GitHub release.
  run('npx changeset tag');
}
