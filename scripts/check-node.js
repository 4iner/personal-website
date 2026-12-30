// Fails fast with a clear message when the wrong Node version is active.
// Without this, Gatsby crashes deep inside a dependency (e.g. "crypto is not defined" on Node 18).
const fs = require('fs');
const path = require('path');

const wanted = fs.readFileSync(path.join(__dirname, '..', '.nvmrc'), 'utf8').trim(); // e.g. v24.24.0
const wantedMajor = Number(wanted.replace(/^v/, '').split('.')[0]);
const currentMajor = Number(process.versions.node.split('.')[0]);

if (currentMajor !== wantedMajor) {
    console.error(
        `\nThis project needs Node ${wantedMajor} (see .nvmrc), but Node ${process.versions.node} is active.\n` +
            `Switch with:  nvm use ${wanted.replace(/^v/, '')}\n` +
            `(nvm-windows needs an Administrator terminal for "nvm use".)\n`,
    );
    process.exit(1);
}
