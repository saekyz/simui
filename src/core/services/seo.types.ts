export type JsonLd = Record<string, unknown> | Record<string, unknown>[];

export interface SeoRouteData {
	title?: string;
	description?: string;
	keywords?: string;
	canonicalPath?: string;
	image?: string;
	robots?: string;
	structuredData?: JsonLd;
}
