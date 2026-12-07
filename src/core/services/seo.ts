import type { MetaDescriptor } from 'react-router';
import {
	SEO_DEFAULT_DESCRIPTION,
	SEO_DEFAULT_IMAGE,
	SEO_DEFAULT_KEYWORDS,
	SEO_DEFAULT_TITLE,
	SEO_ORGANIZATION_SCHEMA,
	SEO_SITE_NAME,
	SEO_SITE_ORIGIN,
	SEO_SOURCE_CODE_SCHEMA,
} from './seo.constants';
import type { JsonLd, SeoRouteData } from './seo.types';

export function resolveTitle(data: SeoRouteData): string {
	if (!data.title) return SEO_DEFAULT_TITLE;
	return data.title.includes(SEO_SITE_NAME) ? data.title : `${data.title} - ${SEO_SITE_NAME}`;
}

function toAbsoluteUrl(pathOrUrl: string): string {
	if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
	return `${SEO_SITE_ORIGIN}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function withAbsoluteUrl(structuredData: JsonLd, canonicalUrl: string, title: string, description: string): JsonLd {
	const enrich = (schema: Record<string, unknown>): Record<string, unknown> => ({
		'@id': schema['@id'] || `${canonicalUrl}#${String(schema['@type'] || 'webpage').toLowerCase()}`,
		url: schema['url'] || canonicalUrl,
		name: schema['name'] || title,
		description: schema['description'] || description,
		...schema,
	});
	return Array.isArray(structuredData) ? structuredData.map(enrich) : enrich(structuredData);
}

function resolveStructuredData(data: SeoRouteData, canonicalUrl: string, title: string, description: string) {
	const pageSchema = data.structuredData
		? withAbsoluteUrl(data.structuredData, canonicalUrl, title, description)
		: {
				'@type': 'WebPage',
				'@id': `${canonicalUrl}#webpage`,
				url: canonicalUrl,
				name: title,
				description,
				isPartOf: { '@id': `${SEO_SITE_ORIGIN}/#website` },
				publisher: { '@id': `${SEO_SITE_ORIGIN}/#organization` },
			};
	return [
		{
			'@type': 'WebSite',
			'@id': `${SEO_SITE_ORIGIN}/#website`,
			name: SEO_SITE_NAME,
			url: SEO_SITE_ORIGIN,
			description: SEO_DEFAULT_DESCRIPTION,
			publisher: { '@id': `${SEO_SITE_ORIGIN}/#organization` },
		},
		SEO_ORGANIZATION_SCHEMA,
		SEO_SOURCE_CODE_SCHEMA,
		...(Array.isArray(pageSchema) ? pageSchema : [pageSchema]),
	];
}

/**
 * Builds the React Router `meta` descriptors for a route (title, description, canonical,
 * Open Graph, Twitter and JSON-LD). Replaces the Angular SeoService.
 */
export function buildMeta(data: SeoRouteData, pathname = '/'): MetaDescriptor[] {
	const title = resolveTitle(data);
	const description = data.description || SEO_DEFAULT_DESCRIPTION;
	const canonicalUrl = toAbsoluteUrl(data.canonicalPath || pathname || '/');
	const imageUrl = toAbsoluteUrl(data.image || SEO_DEFAULT_IMAGE);

	return [
		{ title },
		{ name: 'description', content: description },
		{ name: 'keywords', content: data.keywords || SEO_DEFAULT_KEYWORDS },
		{ name: 'robots', content: data.robots || 'index, follow' },
		{ name: 'author', content: SEO_SITE_NAME },
		{ property: 'og:site_name', content: SEO_SITE_NAME },
		{ property: 'og:type', content: 'website' },
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ property: 'og:url', content: canonicalUrl },
		{ property: 'og:image', content: imageUrl },
		{ name: 'twitter:card', content: 'summary_large_image' },
		{ name: 'twitter:title', content: title },
		{ name: 'twitter:description', content: description },
		{ name: 'twitter:image', content: imageUrl },
		{ tagName: 'link', rel: 'canonical', href: canonicalUrl },
		{
			'script:ld+json': {
				'@context': 'https://schema.org',
				'@graph': resolveStructuredData(data, canonicalUrl, title, description),
			},
		},
	];
}
