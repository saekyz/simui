import type { BundledLanguage, BundledTheme, Highlighter } from 'shiki/bundle/web';

export type CodePreviewLanguage = 'tsx' | 'ts' | 'js' | 'jsx' | 'css' | 'json' | 'sh' | 'html' | 'text';

const SUPPORTED_LANGUAGES = new Set<CodePreviewLanguage>([
	'tsx',
	'ts',
	'js',
	'jsx',
	'css',
	'json',
	'sh',
	'html',
	'text',
]);
const SHIKI_LANGUAGES: BundledLanguage[] = ['tsx', 'ts', 'js', 'jsx', 'css', 'json', 'sh', 'html'];
const SHIKI_THEMES: BundledTheme[] = ['github-light', 'github-dark'];

let highlighterPromise: Promise<Highlighter> | undefined;

function getHighlighter(): Promise<Highlighter> {
	highlighterPromise ??= import('shiki/bundle/web').then(({ createHighlighter }) =>
		createHighlighter({ langs: SHIKI_LANGUAGES, themes: SHIKI_THEMES }),
	);
	return highlighterPromise;
}

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function renderPlainText(code: string): string {
	const content = escapeHtml(code)
		.split('\n')
		.map((line) => `<span class="line">${line || ' '}</span>`)
		.join('\n');
	return `<pre class="shiki"><code>${content}</code></pre>`;
}

export function normalizeLanguage(language: string | null | undefined): CodePreviewLanguage {
	const normalized = language?.trim() as CodePreviewLanguage | undefined;
	return normalized && SUPPORTED_LANGUAGES.has(normalized) ? normalized : 'text';
}

/** Returns highlighted HTML (shiki output is trusted markup). */
export async function highlightCode(code: string, language: string): Promise<string> {
	const lang = normalizeLanguage(language);
	if (lang === 'text') return renderPlainText(code);
	return (await getHighlighter()).codeToHtml(code, {
		lang,
		themes: { light: 'github-light', dark: 'github-dark' },
		defaultColor: false,
	});
}
