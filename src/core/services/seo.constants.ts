export const SEO_SITE_NAME = 'SimUI';
export const SEO_SITE_ORIGIN = 'https://simui.dev';
export const SEO_DEFAULT_IMAGE = '/assets/logos/logo-with-bg.png';
export const SEO_DEFAULT_TITLE = 'SimUI - React UI Components Built With Radix UI and shadcn/ui';
export const SEO_DEFAULT_DESCRIPTION =
	'SimUI is a free, open-source collection of copy-paste React UI components built with Radix UI, shadcn/ui and Tailwind CSS.';
export const SEO_DEFAULT_KEYWORDS =
	'simui, react components, radix ui, shadcn ui, react ui components, react component collection, tailwind css, copy paste components';

export const SEO_ORGANIZATION_SCHEMA = {
	'@type': 'Organization',
	'@id': `${SEO_SITE_ORIGIN}/#organization`,
	name: SEO_SITE_NAME,
	url: SEO_SITE_ORIGIN,
	logo: `${SEO_SITE_ORIGIN}${SEO_DEFAULT_IMAGE}`,
	sameAs: ['https://github.com/dofu-lab/simui', 'https://x.com/PhuongTranDong', 'https://ui.shadcn.com/'],
};

export const SEO_SOURCE_CODE_SCHEMA = {
	'@type': 'SoftwareSourceCode',
	'@id': `${SEO_SITE_ORIGIN}/#source-code`,
	name: `${SEO_SITE_NAME} React component collection`,
	codeRepository: 'https://github.com/dofu-lab/simui',
	programmingLanguage: ['TypeScript', 'TSX', 'CSS'],
	runtimePlatform: 'React',
	license: 'https://github.com/dofu-lab/simui/blob/main/LICENSE',
	description: SEO_DEFAULT_DESCRIPTION,
};
