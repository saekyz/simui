import type { ComponentType } from 'react';

export type ComponentCardLayout = 'third' | 'half' | 'full';
export type ComponentCardAlignment = 'center' | 'text-center' | 'column-center' | 'start';

export interface ComponentCardItem {
	id: string;
	component: ComponentType | null;
	layout: ComponentCardLayout;
	alignment: ComponentCardAlignment;
}
