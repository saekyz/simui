import { cn } from '@/lib/utils';
import { analytics } from '@core/services/analytics.service';
import type { ClassValue } from 'clsx';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ComponentCard } from './component-card';
import { ComponentFullView, type ComponentNavigationRequest } from './component-full-view';
import { Suggestion } from './suggestion';
import type { ComponentCardItem } from './types';

export const FULL_VIEW_QUERY_PARAM = 'full';

export interface PageGridProps {
	components?: ComponentCardItem[];
	fullViewPreviewClass?: ClassValue;
	className?: ClassValue;
}

export function PageGrid({ components = [], fullViewPreviewClass = '', className }: PageGridProps) {
	const location = useLocation();
	const navigate = useNavigate();
	const [mounted, setMounted] = useState(false);
	const [highlightedId, setHighlightedId] = useState<string | null>(null);

	useEffect(() => setMounted(true), []);

	// URL state is only read in the browser (prerendered HTML shows the plain grid).
	const params = new URLSearchParams(mounted ? location.search : '');
	const fragment = mounted ? decodeURIComponent(location.hash.replace(/^#/, '')) : '';
	const previewOnly = params.get(FULL_VIEW_QUERY_PARAM) === 'preview';
	const fullViewRequested = params.has(FULL_VIEW_QUERY_PARAM);
	const routeIndex = fullViewRequested && fragment ? components.findIndex((c) => c.id === fragment) : -1;
	const selectedFullViewIndex = routeIndex === -1 ? null : routeIndex;

	useEffect(() => {
		if (!mounted || fullViewRequested || !fragment) return;
		const timeout = setTimeout(() => {
			const element = document.getElementById(fragment);
			if (!element) return;
			element.scrollIntoView({ behavior: 'smooth', block: 'center' });
			setHighlightedId(fragment);
			setTimeout(() => setHighlightedId(null), 2000);
		}, 150);
		return () => clearTimeout(timeout);
	}, [mounted, fullViewRequested, fragment]);

	const updateComponentFragment = (componentId: string) => {
		const next = new URLSearchParams(location.search);
		next.set(FULL_VIEW_QUERY_PARAM, previewOnly ? 'preview' : '');
		void navigate({ pathname: location.pathname, search: `?${next.toString()}`, hash: componentId });
	};

	const clearFullViewUrl = () => {
		const next = new URLSearchParams(location.search);
		next.delete(FULL_VIEW_QUERY_PARAM);
		const search = next.toString();
		void navigate({ pathname: location.pathname, search: search ? `?${search}` : '', hash: '' });
	};

	const openFullView = (componentId: string) => {
		if (components.some((c) => c.id === componentId)) updateComponentFragment(componentId);
	};

	const trackNavigation = (fromIndex: number, toIndex: number, request?: ComponentNavigationRequest) => {
		const component = components[fromIndex];
		if (!request || !component) return;
		analytics.trackComponentNavigationClicked(component.id, {
			direction: request.direction,
			position: request.position,
			toComponentId: components[toIndex]?.id,
			fromIndex,
			toIndex,
			totalComponents: components.length,
		});
	};

	const goTo = (offset: -1 | 1, request?: ComponentNavigationRequest) => {
		if (selectedFullViewIndex === null) return;
		const target = selectedFullViewIndex + offset;
		if (target < 0 || target >= components.length) return;
		trackNavigation(selectedFullViewIndex, target, request);
		updateComponentFragment(components[target].id);
	};

	return (
		<div className={cn('flex grow flex-col', className)}>
			{!previewOnly && (
				<div className="mb-20 flex-1 overflow-hidden">
					<div className="-m-px grid grid-cols-12 *:px-1 *:py-12 *:not-first:-ms-px *:not-first:-mt-px xl:*:px-12">
						{components.map((component) => (
							<ComponentCard
								key={component.id}
								componentName={component.id}
								layout={component.layout}
								alignment={component.alignment}
								component={component.component}
								highlighted={highlightedId === component.id}
								onFullViewRequested={openFullView}
							/>
						))}
					</div>
				</div>
			)}
			{selectedFullViewIndex !== null && (
				<ComponentFullView
					components={components}
					selectedIndex={selectedFullViewIndex}
					open
					previewOnly={previewOnly}
					previewClass={fullViewPreviewClass}
					onPreviousRequested={(request) => goTo(-1, request)}
					onNextRequested={(request) => goTo(1, request)}
					onCloseRequested={clearFullViewUrl}
				/>
			)}
			{!previewOnly && <Suggestion />}
		</div>
	);
}
