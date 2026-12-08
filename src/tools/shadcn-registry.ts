import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Builds shadcn-compatible registry items (https://ui.shadcn.com/docs/registry) so every example
 * can be installed with `npx shadcn@latest add https://simui.dev/r/{version}/{id}.json`.
 *
 * Output:
 * - `public/r/{version}/{name}.json` for every example, UI primitive, Sim component and helper.
 * - `public/r/{name}.json`, a copy of the latest version.
 * - `public/r/{version}/registry.json`, the registry index.
 */

export const REGISTRY_ORIGIN = 'https://simui.dev';
const SCHEMA_ITEM = 'https://ui.shadcn.com/schema/registry-item.json';
const SCHEMA_REGISTRY = 'https://ui.shadcn.com/schema/registry.json';
/** Packages every React project already has, or that shadcn installs with `init`. */
const PRESET_ITEM = 'simui-preset';
const IMPLICIT_PACKAGES = new Set(['react', 'react-dom', 'clsx', 'tailwind-merge']);

type ItemType = 'registry:component' | 'registry:ui' | 'registry:hook' | 'registry:lib' | 'registry:file';

interface RegistryFile {
	path: string;
	type: ItemType;
	target?: string;
	content: string;
}

export interface ShadcnRegistryItem {
	$schema: string;
	name: string;
	type: ItemType;
	title: string;
	description: string;
	dependencies?: string[];
	registryDependencies?: string[];
	files: RegistryFile[];
}

interface SourceUnit {
	name: string;
	type: ItemType;
	title: string;
	description: string;
	/** Absolute paths of the files in this unit. */
	files: string[];
}

export interface ShadcnRegistryOptions {
	rootDir: string;
	version: string;
	log?: (message: string) => void;
}

function walk(dir: string): string[] {
	if (!fs.existsSync(dir)) return [];
	return fs
		.readdirSync(dir, { withFileTypes: true })
		.flatMap((entry) => (entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))
		.sort();
}

function isSource(file: string): boolean {
	return /\.tsx?$/.test(file) && !/\.(spec|test)\.tsx?$/.test(file);
}

function titleCase(value: string): string {
	return value
		.split('-')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
}

function collectUnits(srcDir: string): SourceUnit[] {
	const units: SourceUnit[] = [];
	const categoriesDir = path.join(srcDir, 'features/component-showcase/categories');
	for (const file of walk(categoriesDir)) {
		if (!file.endsWith('.tsx') || path.basename(path.dirname(file)) !== 'examples') continue;
		const id = path.basename(file, '.tsx');
		units.push({
			name: id,
			type: 'registry:component',
			title: titleCase(id),
			description: `SimUI ${titleCase(id)} example.`,
			files: [file],
		});
	}
	for (const file of walk(path.join(srcDir, 'components/ui')).filter(isSource)) {
		const name = path.basename(file).replace(/\.tsx?$/, '');
		units.push({
			name: `ui-${name}`,
			type: 'registry:ui',
			title: titleCase(name),
			description: `SimUI ${titleCase(name)} primitive.`,
			files: [file],
		});
	}
	const simDir = path.join(srcDir, 'components/sim');
	if (fs.existsSync(simDir)) {
		for (const entry of fs.readdirSync(simDir, { withFileTypes: true }).filter((item) => item.isDirectory())) {
			units.push({
				name: `sim-${entry.name}`,
				type: 'registry:component',
				title: titleCase(entry.name),
				description: `SimUI ${titleCase(entry.name)} component.`,
				files: walk(path.join(simDir, entry.name)).filter(isSource),
			});
		}
	}
	for (const file of walk(path.join(srcDir, 'hooks')).filter(isSource)) {
		const name = path.basename(file).replace(/\.tsx?$/, '');
		units.push({
			name: `hook-${name}`,
			type: 'registry:hook',
			title: titleCase(name),
			description: `SimUI ${name} hook.`,
			files: [file],
		});
	}
	for (const file of walk(path.join(srcDir, 'lib')).filter(isSource)) {
		const name = path.basename(file).replace(/\.tsx?$/, '');
		if (name === 'utils') continue;
		units.push({
			name: `lib-${name}`,
			type: 'registry:lib',
			title: titleCase(name),
			description: `SimUI ${name} helper.`,
			files: [file],
		});
	}
	for (const file of walk(path.join(srcDir, 'components/icons')).filter(isSource)) {
		const name = path.basename(file).replace(/\.tsx?$/, '');
		units.push({
			name: `icons-${name}`,
			type: 'registry:lib',
			title: titleCase(name),
			description: `SimUI ${name} icons.`,
			files: [file],
		});
	}
	const preset = path.join(srcDir, 'styles/simui-preset.css');
	if (fs.existsSync(preset)) {
		units.push({
			name: PRESET_ITEM,
			type: 'registry:file',
			title: 'SimUI preset',
			description:
				'Tailwind CSS variants and utilities the SimUI primitives rely on. Import it from your global stylesheet.',
			files: [preset],
		});
	}
	return units;
}

function resolveModule(base: string): string | null {
	for (const candidate of [
		base,
		`${base}.ts`,
		`${base}.tsx`,
		path.join(base, 'index.ts'),
		path.join(base, 'index.tsx'),
	]) {
		if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
	}
	return null;
}

function packageName(specifier: string): string {
	const parts = specifier.split('/');
	return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]!;
}

/** Path of a file inside the user's project, mirroring this repository's `src` layout. */
function projectPath(srcDir: string, file: string): string {
	return path.relative(srcDir, file).split(path.sep).join('/');
}

export function publishShadcnRegistry(options: ShadcnRegistryOptions): ShadcnRegistryItem[] {
	const { rootDir, version } = options;
	const log = options.log ?? console.log;
	const srcDir = path.join(rootDir, 'src');
	const packageJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')) as {
		dependencies?: Record<string, string>;
		devDependencies?: Record<string, string>;
	};
	const versions = { ...packageJson.devDependencies, ...packageJson.dependencies };
	const units = collectUnits(srcDir);
	const owner = new Map<string, SourceUnit>();
	for (const unit of units) for (const file of unit.files) owner.set(file, unit);

	const items: ShadcnRegistryItem[] = units.map((unit) => {
		const dependencies = new Set<string>();
		const registryDependencies = new Set<string>();
		if (unit.type === 'registry:ui') registryDependencies.add(`${REGISTRY_ORIGIN}/r/${version}/${PRESET_ITEM}.json`);
		const files = unit.files.map((file) => {
			let content = fs.readFileSync(file, 'utf8');
			if (file.endsWith('.css'))
				return { path: projectPath(srcDir, file), type: unit.type, target: projectPath(srcDir, file), content };
			content = content.replace(/(from\s+|import\s+)'([^']+)'/g, (match, keyword: string, specifier: string) => {
				if (specifier.startsWith('.') || specifier.startsWith('@/')) {
					const target = specifier.startsWith('@/')
						? resolveModule(path.join(srcDir, specifier.slice(2)))
						: resolveModule(path.resolve(path.dirname(file), specifier));
					if (!target) throw new Error(`Cannot resolve "${specifier}" imported by ${file}.`);
					if (specifier === '@/lib/utils') return match;
					const dependency = owner.get(target);
					if (!dependency) throw new Error(`"${specifier}" imported by ${file} is not part of the registry.`);
					if (dependency !== unit) {
						registryDependencies.add(`${REGISTRY_ORIGIN}/r/${version}/${dependency.name}.json`);
						if (specifier.startsWith('.')) {
							// Sibling UI imports become alias imports so they resolve in the user's project.
							const aliased = `@/${projectPath(srcDir, target).replace(/(\/index)?\.tsx?$/, '')}`;
							return `${keyword}'${aliased}'`;
						}
					}
					return match;
				}
				const name = packageName(specifier);
				if (!IMPLICIT_PACKAGES.has(name)) {
					const range = versions[name];
					dependencies.add(range ? `${name}@${range}` : name);
				}
				return match;
			});
			const relative = projectPath(srcDir, file);
			const target =
				unit.type === 'registry:component' && unit.files.length === 1
					? `components/simui/${path.basename(file)}`
					: relative;
			return {
				path: target,
				type: unit.type,
				...(target !== relative || unit.type !== 'registry:ui' ? { target: target } : {}),
				content,
			};
		});
		return {
			$schema: SCHEMA_ITEM,
			name: unit.name,
			type: unit.type,
			title: unit.title,
			description: unit.description,
			...(dependencies.size ? { dependencies: [...dependencies].sort() } : {}),
			...(registryDependencies.size ? { registryDependencies: [...registryDependencies].sort() } : {}),
			files,
		};
	});

	const outDir = path.join(rootDir, 'public/r');
	const versionDir = path.join(outDir, version);
	fs.rmSync(outDir, { recursive: true, force: true });
	fs.mkdirSync(versionDir, { recursive: true });
	for (const item of items) {
		const json = `${JSON.stringify(item, null, '\t')}\n`;
		fs.writeFileSync(path.join(versionDir, `${item.name}.json`), json);
		fs.writeFileSync(
			path.join(outDir, `${item.name}.json`),
			json.replaceAll(`${REGISTRY_ORIGIN}/r/${version}/`, `${REGISTRY_ORIGIN}/r/`),
		);
	}
	const index = {
		$schema: SCHEMA_REGISTRY,
		name: 'simui',
		homepage: REGISTRY_ORIGIN,
		items: items.map(({ $schema: _schema, files, ...item }) => ({
			...item,
			files: files.map(({ content: _content, ...file }) => file),
		})),
	};
	fs.writeFileSync(path.join(versionDir, 'registry.json'), `${JSON.stringify(index, null, '\t')}\n`);
	fs.writeFileSync(
		path.join(outDir, 'registry.json'),
		`${JSON.stringify(index, null, '\t')}\n`.replaceAll(`${REGISTRY_ORIGIN}/r/${version}/`, `${REGISTRY_ORIGIN}/r/`),
	);
	log(`Published ${items.length} shadcn registry items for ${version}.`);
	return items;
}
