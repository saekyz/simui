import { SEO_SITE_ORIGIN } from '@core/services/seo.constants';
import type { SeoRouteData } from '@core/services/seo.types';

export const componentSeo = (name: string, path: string, description: string, keywords: string): SeoRouteData => ({
	title: `${name} React Components`,
	description: `${description} Explore copy-paste React ${name.toLowerCase()} examples built with Radix UI primitives, shadcn/ui and Tailwind CSS.`,
	keywords: `${keywords}, simui ${name.toLowerCase()}, react ${name.toLowerCase()} component, shadcn ui ${name.toLowerCase()}, react component collection, tailwind css`,
	canonicalPath: `/components/${path}`,
	structuredData: [
		{
			'@type': 'CollectionPage',
			'@id': `${SEO_SITE_ORIGIN}/components/${path}#collection`,
			url: `${SEO_SITE_ORIGIN}/components/${path}`,
			name: `${name} React Components - SimUI`,
			description: `${description} These SimUI examples are designed for React projects using Radix UI, shadcn/ui and Tailwind CSS.`,
			isPartOf: { '@id': `${SEO_SITE_ORIGIN}/#website` },
		},
		{
			'@type': 'BreadcrumbList',
			'@id': `${SEO_SITE_ORIGIN}/components/${path}#breadcrumb`,
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: SEO_SITE_ORIGIN },
				{ '@type': 'ListItem', position: 2, name: 'Components', item: `${SEO_SITE_ORIGIN}/components` },
				{ '@type': 'ListItem', position: 3, name, item: `${SEO_SITE_ORIGIN}/components/${path}` },
			],
		},
	],
});

/** SEO data of the top-level pages (ported from the Angular route `data`). */
export const PAGE_SEO = {
	author: {
		title: 'Phuong Tran - Product Engineer and Team Lead',
		description:
			'Meet Phuong Tran, a product engineer working across Angular, React, React Native, backend systems, AI integrations, and agent workflows, alongside Scrum Master and Squad Lead responsibilities.',
		keywords:
			'Phuong Tran, product engineer, Angular, React, React Native, backend engineer, AI integration, AI agents, Scrum Master, Squad Lead',
		canonicalPath: '/author',
		structuredData: {
			'@type': 'Person',
			'@id': `${SEO_SITE_ORIGIN}/author#person`,
			name: 'Phuong Tran',
			url: `${SEO_SITE_ORIGIN}/author`,
			jobTitle: 'Product Engineer, Scrum Master, and Squad Lead',
			knowsAbout: [
				'Angular',
				'React',
				'React Native',
				'Backend engineering',
				'AI integration',
				'AI agents',
				'Product ownership',
				'Team collaboration',
			],
			email: 'trandongphuongtdp@gmail.com',
			sameAs: [
				'https://github.com/dongphuong0905',
				'https://www.linkedin.com/in/dongphuongtran/',
				'https://x.com/PhuongTranDong',
			],
		},
	},
	profile: {
		title: 'Profile Settings - SimUI',
		description: 'Manage your profile settings and preferences in SimUI.',
		keywords: 'profile settings, user preferences, simui, react',
	},
	'terms-and-conditions': {
		title: 'Terms and Conditions - SimUI',
		description:
			'Read the terms and conditions for using SimUI, including free React components and optional paid theme features.',
		keywords: 'terms and conditions, simui, react, ui components, legal',
		canonicalPath: '/terms-and-conditions',
	},
	'privacy-policy': {
		title: 'Privacy Policy - SimUI',
		description: 'Learn how SimUI collects, uses, and protects your personal information.',
		keywords: 'privacy policy, data protection, simui, gdpr, user privacy',
		canonicalPath: '/privacy-policy',
	},
	introduction: {
		title: 'SimUI Introduction',
		description:
			'Learn how SimUI helps React teams copy, customize, and ship Radix UI based components with shadcn/ui and Tailwind CSS.',
		keywords:
			'simui introduction, react radix ui, shadcn ui, react component collection, copy paste react components, tailwind css',
		canonicalPath: '/introduction',
		structuredData: {
			'@type': 'TechArticle',
			'@id': `${SEO_SITE_ORIGIN}/introduction#article`,
			headline: 'Get started with SimUI for React, Radix UI and shadcn/ui',
			proficiencyLevel: 'Beginner',
			dependencies: ['React', 'Radix UI', 'shadcn/ui', 'Tailwind CSS'],
		},
	},
	changelog: {
		title: 'SimUI Registry Changelog',
		description:
			'Compare SimUI component source changes across supported Radix UI registry releases, including added, updated, and removed components.',
		keywords:
			'simui changelog, radix ui versions, react component changelog, simui registry history, component source changes',
		canonicalPath: '/changelog',
		structuredData: {
			'@type': 'CollectionPage',
			'@id': `${SEO_SITE_ORIGIN}/changelog#collection`,
			url: `${SEO_SITE_ORIGIN}/changelog`,
			name: 'SimUI Registry Changelog',
			description: 'Version-by-version SimUI component source changes for supported Radix UI releases.',
			isPartOf: { '@id': `${SEO_SITE_ORIGIN}/#website` },
		},
	},
	'theme-editor': {
		title: 'React Theme Editor',
		description:
			'Customize SimUI and shadcn/ui compatible React themes with a visual Tailwind CSS theme editor and exportable CSS tokens.',
		keywords: 'react theme editor, shadcn ui theme, tailwind css theme editor, simui themes',
		canonicalPath: '/theme-editor',
		structuredData: {
			'@type': 'SoftwareApplication',
			'@id': `${SEO_SITE_ORIGIN}/theme-editor#application`,
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'Web',
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		},
	},
	'auth/google/callback': {
		title: 'Signing in...',
		description: 'Google authentication callback',
	},
	pricing: {
		title: 'SimUI Pricing',
		description:
			'Use SimUI React components for free, then upgrade only when you need unlimited saved themes, full history, and priority support.',
		keywords: 'simui pricing, react components free, shadcn ui theme editor, simui pro, react theme history',
		canonicalPath: '/pricing',
	},
	'payment/success': {
		title: 'Subscription Activated - SimUI',
		description: 'Your SimUI Pro subscription is active.',
	},
} satisfies Record<string, SeoRouteData>;

/** Showcase categories in route order: [name, description, keywords]. */
export const CATEGORY_SEO_INPUT: Record<string, [string, string, string]> = {
	accordion: [
		'Accordion',
		'Accordion components for toggling grouped content visibility.',
		'accordion, react component, collapse',
	],
	alert: [
		'Alert',
		'Alert components for displaying important messages, notices, and warnings.',
		'alert, notice, warning, react',
	],
	attachment: [
		'Attachment',
		'Attachment components for file metadata, image previews, upload states, and grouped files.',
		'attachment, file preview, upload status, react component',
	],
	avatar: [
		'Avatar',
		'Avatar components for user photos, initials, groups, and profile identity.',
		'avatar, profile, image, react',
	],
	badge: [
		'Badge',
		'Badge components for labels, statuses, counters, and compact metadata.',
		'badge, label, status, react',
	],
	banner: [
		'Banner',
		'Banner components for prominent messages, announcements, and page-level calls to action.',
		'banner, hero, notification, react',
	],
	breadcrumb: [
		'Breadcrumb',
		'Breadcrumb components for hierarchical navigation in React applications.',
		'breadcrumb, navigation, react',
	],
	button: [
		'Button',
		'Button components with action states, variants, icon layouts, and loading patterns.',
		'button, action, ui, react',
	],
	calendar: [
		'Calendar',
		'Calendar components for date selection, scheduling interfaces, and date-driven forms.',
		'calendar, date picker, react component',
	],
	card: [
		'Card',
		'Card components for organizing content, dashboards, settings, and product UI sections.',
		'card, container, react',
	],
	checkbox: [
		'Checkbox',
		'Checkbox components for boolean selection, settings, filters, and accessible forms.',
		'checkbox, input, form, react',
	],
	'color-picker': [
		'Color Picker',
		'Solid color picker components for accessible HEX, RGB, HSL, and OKLCH color selection.',
		'color picker, color input, hex, rgb, hsl, oklch, react',
	],
	dialog: [
		'Dialog',
		'Dialog components for modals, confirmations, forms, and focused user tasks.',
		'dialog, modal, popup, react',
	],
	dropdown: [
		'Dropdown',
		'Dropdown components for menus, action lists, navigation controls, and compact choices.',
		'dropdown, menu, react',
	],
	'empty-state': [
		'Empty State',
		'Empty state components for search results, projects, team invitations, and integrations.',
		'empty state, no results, onboarding, react component',
	],
	'event-calendar': [
		'Event Calendar',
		'Event calendar components for schedules, timelines, and date-based planning UI.',
		'calendar, events, date, react',
	],
	'file-upload': [
		'File Upload',
		'File upload components for drag-and-drop uploads, file previews, and form attachments.',
		'file upload, dropzone, react',
	],
	input: [
		'Input',
		'Input components for forms, search fields, grouped controls, and text entry patterns.',
		'input, form, text field, react',
	],
	'image-cropper': [
		'Image Cropper',
		'Image cropper components for avatar editing, uploads, and media preparation.',
		'image cropper, react component, image upload',
	],
	notification: [
		'Notification',
		'Notification components for toast messages, alerts, activity updates, and transient feedback.',
		'notification, toast, snackbar, react',
	],
	popover: [
		'Popover',
		'Popover components for contextual information, inline controls, and lightweight overlays.',
		'popover, tooltip, react',
	],
	radio: [
		'Radio',
		'Radio components for single-choice selection, settings, filters, and accessible forms.',
		'radio, form, selection, react',
	],
	select: [
		'Select',
		'Select components for dropdown choices, command-style pickers, and form selection UI.',
		'select, dropdown, form, react',
	],
	sidebar: [
		'Sidebar',
		'Sidebar components for application navigation, workspaces, and collapsible layouts.',
		'sidebar, navigation, application shell, react',
	],
	slider: [
		'Slider',
		'Slider components for ranges, numeric controls, filters, and interactive settings.',
		'slider, range, input, react',
	],
	switch: [
		'Switch',
		'Switch components for toggles, preferences, feature flags, and binary settings.',
		'switch, toggle, react',
	],
	tabs: [
		'Tabs',
		'Tabs components for switching between related views, panels, and settings sections.',
		'tabs, navigation, react',
	],
	pagination: [
		'Pagination',
		'Pagination components for navigating long lists, tables, and search results.',
		'pagination, navigation, list, react',
	],
};

export const CATEGORY_SEO: Record<string, SeoRouteData> = Object.fromEntries(
	Object.entries(CATEGORY_SEO_INPUT).map(([path, [name, description, keywords]]) => [
		path,
		componentSeo(name, path, description, keywords),
	]),
);
