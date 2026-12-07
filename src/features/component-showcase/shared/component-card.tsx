import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { ClientOnly } from '@/shared/components/client-only';
import { analytics, type ComponentInteractionType } from '@core/services/analytics.service';
import { REGISTRY_VERSION_QUERY_PARAM } from '@core/services/registry-version.store';
import { REGISTRY_LIBRARY_NAME } from '@core/shell/registry-version-menu';
import { ResizableSheetHandle } from '@shared/components/resizable-sheet-handle';
import type { ClassValue } from 'clsx';
import { CheckIcon, CodeIcon, FullscreenIcon, LinkIcon } from 'lucide-react';
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { CodePreview } from './code-preview';
import { useComponentSource } from './registry-source';
import type { ComponentCardAlignment, ComponentCardLayout } from './types';

const CARD_ALIGNMENT_CLASSES: Record<ComponentCardAlignment, string> = {
	center: 'flex justify-center items-center',
	'text-center': 'text-center',
	'column-center': 'flex flex-col items-center',
	start: 'flex justify-start items-center',
};

const CARD_LAYOUT_CLASSES: Record<ComponentCardLayout, string> = {
	third: 'col-span-12 sm:col-span-6 lg:col-span-4',
	half: 'col-span-12 sm:col-span-6 lg:col-span-6',
	full: 'col-span-12 sm:col-span-12 lg:col-span-12',
};

const ACTION_BUTTON_CLASS =
	'text-muted-foreground/80 hover:text-foreground transition-none hover:bg-transparent disabled:opacity-100';

export interface ComponentCardProps {
	component: ComponentType | null;
	componentName: string;
	highlighted?: boolean;
	className?: ClassValue;
	layout?: ComponentCardLayout;
	alignment?: ComponentCardAlignment;
	onFullViewRequested?: (componentId: string) => void;
}

function ActionTooltip({ label, children }: { label: string; children: ReactNode }) {
	return (
		<Tooltip>
			<TooltipTrigger asChild>{children}</TooltipTrigger>
			<TooltipContent>
				<span className="flex items-center">{label}</span>
			</TooltipContent>
		</Tooltip>
	);
}

export function ComponentCard({
	component: Component,
	componentName,
	highlighted = false,
	className,
	layout = 'third',
	alignment = 'center',
	onFullViewRequested,
}: ComponentCardProps) {
	const hostRef = useRef<HTMLDivElement>(null);
	const demoInteractionTracked = useRef(false);
	const [sheetOpen, setSheetOpen] = useState(false);
	const [codeRequested, setCodeRequested] = useState(false);
	const [linkCopied, setLinkCopied] = useState(false);
	const source = useComponentSource(componentName, codeRequested);
	const { registry } = source;
	const version = registry.selectedVersion;

	useEffect(() => {
		const el = hostRef.current;
		if (!el || typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				analytics.trackComponentViewed(componentName);
				observer.disconnect();
			},
			{ threshold: 0.5 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, [componentName]);

	const trackDemoInteraction = (interactionType: ComponentInteractionType) => {
		if (demoInteractionTracked.current) return;
		demoInteractionTracked.current = true;
		analytics.trackComponentDemoInteracted(componentName, interactionType);
	};

	const shareComponent = () => {
		const url = new URL(window.location.href);
		if (version) url.searchParams.set(REGISTRY_VERSION_QUERY_PARAM, version);
		url.hash = componentName;
		void navigator.clipboard?.writeText(url.toString());
		setLinkCopied(true);
		setTimeout(() => setLinkCopied(false), 3000);
		analytics.trackComponentShared(componentName);
	};

	const openCode = () => {
		setSheetOpen(true);
		analytics.trackComponentCodeSheetOpened(componentName);
		setCodeRequested(true);
	};

	const requestFullView = () => {
		analytics.trackComponentFullViewRequested(componentName);
		onFullViewRequested?.(componentName);
	};

	const versionLabel = version && (
		<span className="text-muted-foreground text-sm font-normal">
			{' '}
			for {REGISTRY_LIBRARY_NAME} {version}
		</span>
	);

	return (
		<div
			ref={hostRef}
			id={componentName}
			data-slot="component-card"
			className={cn(
				'group/item group relative flex border transition-[box-shadow] duration-500 has-[[data-comp-loading=true]]:border-none',
				highlighted ? 'ring-primary/50 ring-2 ring-inset' : '',
				CARD_LAYOUT_CLASSES[layout],
				CARD_ALIGNMENT_CLASSES[alignment],
				className,
			)}>
			<div
				className="contents"
				onClick={() => trackDemoInteraction('click')}
				onInput={() => trackDemoInteraction('input')}
				onChange={() => trackDemoInteraction('change')}
				onKeyDown={() => trackDemoInteraction('keyboard')}>
				{Component && (
					<ClientOnly>
						<Component />
					</ClientOnly>
				)}
			</div>
			<Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
				<div className="absolute -top-2 right-0 flex w-full items-center justify-between px-2 pt-2">
					<span className="text-muted-foreground/80 me-1 text-xs">{import.meta.env.DEV && componentName}</span>
					<div className="flex items-center lg:opacity-0 lg:group-focus-within/item:opacity-100 lg:group-hover/item:opacity-100">
						<ActionTooltip label="Copy link">
							<Button size="icon" variant="link" className={ACTION_BUTTON_CLASS} onClick={shareComponent}>
								{linkCopied ? <CheckIcon className="size-4" /> : <LinkIcon className="size-4" />}
							</Button>
						</ActionTooltip>
						<ActionTooltip label="Full view">
							<Button
								size="icon"
								variant="link"
								aria-label="Open full view"
								className={ACTION_BUTTON_CLASS}
								onClick={requestFullView}>
								<FullscreenIcon className="size-4" />
							</Button>
						</ActionTooltip>
						<ActionTooltip label="View code">
							<Button
								size="icon"
								variant="link"
								aria-label="View code"
								className={ACTION_BUTTON_CLASS}
								onClick={openCode}>
								<CodeIcon className="size-4" />
							</Button>
						</ActionTooltip>
					</div>
				</div>
				<SheetContent
					side="right"
					className="flex max-h-dvh min-h-0 flex-col overflow-visible data-[side=right]:w-[calc(100%-(--spacing(12)))] data-[side=right]:max-w-sm data-[side=right]:sm:max-w-3xl">
					<SheetTitle className="sr-only">{componentName} source</SheetTitle>
					<SheetDescription className="sr-only">
						Installation command and source code of {componentName}.
					</SheetDescription>
					<ResizableSheetHandle />
					<div className="spartan-scroll flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
						<div className="mb-4">
							<h4 className="mb-2 text-lg font-semibold">
								Installation
								{versionLabel}
							</h4>
							<div className="mt-3">
								{registry.isLoading ? (
									<p className="text-muted-foreground text-sm">Loading published registry versions…</p>
								) : registry.hasError ? (
									<p className="text-muted-foreground text-sm">
										Installation is unavailable because the registry manifest could not be loaded.
									</p>
								) : !source.componentAvailable ? (
									<p className="text-muted-foreground text-sm">
										{componentName} is not available for {REGISTRY_LIBRARY_NAME} {version}.
									</p>
								) : (
									<CodePreview
										language="sh"
										analyticsCopyKind="install_cli"
										analyticsComponentId={componentName}
										analyticsRegistryVersion={version ?? undefined}
										code={source.installCommand}
										fileName={`Install ${componentName}`}
									/>
								)}
							</div>
						</div>
						<div className="flex min-h-0 flex-1 flex-col">
							<h4 className="mb-2 text-lg font-semibold">
								Code
								{versionLabel}
							</h4>
							<SourceState
								status={source.status}
								errorMessage="Source could not be loaded. Close and reopen the code panel to retry."
							/>
							{source.status === 'ready' && (
								<CodePreview
									analyticsCopyKind="component_code"
									analyticsComponentId={componentName}
									analyticsRegistryVersion={version ?? undefined}
									code={source.code}
									fileName={`${componentName}.tsx`}
								/>
							)}
						</div>
					</div>
				</SheetContent>
			</Sheet>
		</div>
	);
}

export function SourceState({
	status,
	errorMessage,
	className = 'text-muted-foreground flex h-full items-center justify-center text-sm',
}: {
	status: string;
	errorMessage: string;
	className?: string;
}) {
	let message: string | null = null;
	if (status === 'loading' || status === 'manifest-loading') message = 'Loading registry source…';
	else if (status === 'unavailable')
		message = `This component is unavailable for the selected ${REGISTRY_LIBRARY_NAME} version.`;
	else if (status === 'manifest-error')
		message = 'Registry source is unavailable because the manifest could not be loaded.';
	else if (status === 'error') message = errorMessage;
	return message ? <div className={className}>{message}</div> : null;
}
