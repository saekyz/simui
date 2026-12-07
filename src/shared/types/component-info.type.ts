import type { ComponentType } from 'react';

export type ComponentInfo = {
	name: string;
	description?: string;
	compNumber: number;
	thumbnail: ComponentType;
	path: string;
	isNew?: boolean;
};
