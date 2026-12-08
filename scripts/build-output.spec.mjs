import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// Run after `pnpm build`.
const client = new URL('../build/client/', import.meta.url);
const read = (path) => readFileSync(new URL(path, client), 'utf8');

test('public documents are prerendered with their content', () => {
	const html = read('components/button/index.html');
	assert.match(html, /<title>[^<]*Button/i);
	assert.match(html, /id="button-01"/);
	assert.ok(existsSync(new URL('index.html', client)));
	assert.ok(existsSync(new URL('theme-editor/index.html', client)));
});

test('private routes are not prerendered and fall back to the SPA shell', () => {
	for (const path of ['profile', 'auth/google/callback', 'payment/success']) {
		assert.ok(!existsSync(new URL(`${path}/index.html`, client)), path);
	}
	assert.ok(existsSync(new URL('__spa-fallback.html', client)));
	assert.ok(existsSync(new URL('404.html', client)));
	const netlify = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
	for (const path of ['/profile', '/auth/google/callback', '/payment/success']) {
		assert.match(netlify, new RegExp(`from = "${path}"\\s+to = "/__spa-fallback.html"\\s+status = 200`));
	}
	assert.match(netlify, /for = "\/profile"\s+\[headers.values\]\s+Cache-Control = "no-store"/);
});

test('registry metadata and static assets are published', () => {
	const manifest = JSON.parse(read('registry/manifest.json'));
	assert.ok(manifest.latest);
	assert.ok(existsSync(new URL('r/registry.json', client)));
	assert.match(read('silent-refresh.html'), /postMessage/);
	assert.match(read('sitemap.xml'), /<loc>https:\/\/simui\.dev\/components\/button<\/loc>/);
});
