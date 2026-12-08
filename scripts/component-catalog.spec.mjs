import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';
import { componentCatalog } from '../src/features/component-showcase/category-catalog.ts';

const showcaseRoot = new URL('../src/features/component-showcase/', import.meta.url);

function readSource(path, root = showcaseRoot) {
	return ts.createSourceFile(path, readFileSync(new URL(path, root), 'utf8'), ts.ScriptTarget.Latest, true);
}

test('category navigation does not load examples or thumbnails', () => {
	const source = readSource('category-catalog.ts');
	const imports = source.statements.filter(ts.isImportDeclaration);
	assert.ok(imports.every((statement) => statement.importClause?.isTypeOnly));
	const badges = readFileSync(new URL('shared/component-badges.tsx', showcaseRoot), 'utf8');
	assert.ok(!badges.includes('home-catalog'));
});

test('home thumbnails cover every category', () => {
	const source = readSource('home-catalog.ts');
	for (const statement of source.statements.filter(ts.isImportDeclaration)) {
		assert.doesNotMatch(statement.moduleSpecifier.text, /\.registry|\/examples/);
	}
	const paths = [];
	function visit(node) {
		if (ts.isPropertyAssignment(node) && ts.isStringLiteral(node.name)) paths.push(node.name.text);
		ts.forEachChild(node, visit);
	}
	visit(source);
	assert.deepEqual(paths.sort(), componentCatalog.map((category) => category.path).sort());
});

test('every category has a route module', () => {
	const routes = readFileSync(new URL('../src/routes.ts', import.meta.url), 'utf8');
	for (const category of componentCatalog) {
		const slug = category.path.split('/').at(-1);
		assert.match(routes, new RegExp(`route\\('${slug}', 'routes/components/${slug}\\.tsx'\\)`), slug);
	}
});

for (const category of componentCatalog) {
	test(`${category.name} count matches its registered examples`, () => {
		const slug = category.path.split('/').at(-1);
		const file = slug === 'event-calendar' ? `${slug}.page.tsx` : `${slug}.registry.ts`;
		const source = readSource(`categories/${slug}/${file}`);
		const ids = [];
		function visit(node) {
			if (ts.isPropertyAssignment(node) && node.name.getText(source) === 'id' && ts.isStringLiteral(node.initializer)) {
				ids.push(node.initializer.text);
			}
			ts.forEachChild(node, visit);
		}
		visit(source);
		assert.equal(new Set(ids).size, ids.length, 'example IDs must be unique');
		assert.equal(category.compNumber, ids.length, 'update category-catalog.ts when changing registered examples');
	});
}
