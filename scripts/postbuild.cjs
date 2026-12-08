// @ts-check
'use strict';

/**
 * Post-build step: unmatched routes are served the SPA shell with a 404 status
 * (see netlify.toml), so the client renders the not-found page.
 */
const fs = require('node:fs');
const path = require('node:path');

const clientDir = path.join(process.cwd(), 'build', 'client');
const shell = path.join(clientDir, '__spa-fallback.html');

if (!fs.existsSync(shell)) {
	console.error('postbuild: build/client/__spa-fallback.html is missing. Did react-router build run?');
	process.exit(1);
}

fs.copyFileSync(shell, path.join(clientDir, '404.html'));
console.log('postbuild: wrote build/client/404.html');
