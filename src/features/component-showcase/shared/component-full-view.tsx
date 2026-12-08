import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useMediaQuery } from '@/lib/use-media-query';
import { cn } from '@/lib/utils';
import type { ComponentNavigationDirection, ComponentNavigationPosition } from '@core/services/analytics.service';
import { REGISTRY_LIBRARY_NAME } from '@core/shell/registry-version-menu';
import type { ClassValue } from 'clsx';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CodePreview } from './code-preview';
import { SourceState } from './component-card';
import { useComponentSource } from './registry-source';
import type { ComponentCardItem } from './types';

export type ComponentNavigationRequest = {
	direction: ComponentNavigationDirection;
	position: ComponentNavigationPosition;
};

export interface ComponentFullViewProps {
	components: ComponentCardItem[];
	selectedIndex: number;
	open?: boolean;
	previewOnly?: boolean;
	previewClass?: ClassValue;
	onPreviousRequested?: (request: ComponentNavigationRequest) => void;
	onNextRequested?: (request: ComponentNavigationRequest) => void;
	onCloseRequested?: () => void;
}

const LEAVE_DURATION_MS = 220;

export function ComponentFullView({
	components,
	selectedIndex,
	open = false,
	previewOnly = false,
	previewClass,
	onPreviousRequested,
	onNextRequested,
	onCloseRequested,
}: ComponentFullViewProps) {
	const isDesktop = useMediaQuery('(min-width: 768px)');
	const item = components[selectedIndex] ?? null;
	const source = useComponentSource(item?.id, !previewOnly);
	const { registry } = source;
	const version = registry.selectedVersion;
	const canGoPrevious = selectedIndex > 0;
	const canGoNext = selectedIndex < components.length - 1;

	// Swipe animation: keep the previous item mounted with a leave class while the new one enters.
	const [direction, setDirection] = useState<ComponentNavigationDirection | null>(null);
	const [leaving, setLeaving] = useState<ComponentCardItem | null>(null);
	const lastItem = useRef<ComponentCardItem | null>(item);
	useEffect(() => {
		const previous = lastItem.current;
		lastItem.current = item;
		if (!direction || !previous || previous.id === item?.id) return;
		setLeaving(previous);
		const timeout = setTimeout(() => setLeaving(null), LEAVE_DURATION_MS);
		return () => clearTimeout(timeout);
	}, [item, direction]);

	const enterClass = direction
		? direction === 'next'
			? 'preview-swipe-next-enter'
			: 'preview-swipe-previous-enter'
		: '';
	const leaveClass = direction
		? direction === 'next'
			? 'preview-swipe-next-leave'
			: 'preview-swipe-previous-leave'
		: '';

	const requestNavigation = (dir: ComponentNavigationDirection, position: ComponentNavigationPosition) => {
		if ((dir === 'previous' && !canGoPrevious) || (dir === 'next' && !canGoNext)) return;
		setDirection(dir);
		const request = { direction: dir, position };
		if (dir === 'previous') onPreviousRequested?.(request);
		else onNextRequested?.(request);
	};

	const renderHost = (previewItem: ComponentCardItem, animationClass: string) => {
		const Component = previewItem.component;
		return (
			<div
				key={previewItem.id}
				data-testid="component-preview-animation-host"
				data-component-id={previewItem.id}
				className={cn(
					'col-start-1 row-start-1 flex min-h-40 w-full min-w-0 items-center justify-center',
					animationClass,
				)}>
				{Component && <Component />}
			</div>
		);
	};

	const previewPanel = (current: ComponentCardItem) => (
		<div
			data-testid="component-full-view-preview"
			className={cn('bg-background relative flex size-full min-h-0 overflow-auto p-4', previewClass)}>
			<div className="m-auto grid min-h-40 w-full min-w-0 overflow-hidden py-2">
				{leaving && leaving.id !== current.id && renderHost(leaving, leaveClass)}
				{renderHost(current, enterClass)}
			</div>
			{!previewOnly && (
				<div className="absolute bottom-0 left-1/2 flex shrink-0 -translate-x-1/2 -translate-y-1/2 items-center gap-1">
					<Button
						size="icon-sm"
						variant="outline"
						aria-label="Previous component"
						className="focus-visible:ring-ring focus-visible:ring-2"
						disabled={!canGoPrevious}
						onClick={() => requestNavigation('previous', 'left_panel')}>
						<ChevronLeftIcon className="size-4" />
					</Button>
					<Button
						size="icon-sm"
						variant="outline"
						aria-label="Next component"
						className="focus-visible:ring-ring focus-visible:ring-2"
						disabled={!canGoNext}
						onClick={() => requestNavigation('next', 'left_panel')}>
						<ChevronRightIcon className="size-4" />
					</Button>
				</div>
			)}
		</div>
	);

	const versionLabel = version && (
		<span className="text-muted-foreground font-normal">
			{' '}
			for {REGISTRY_LIBRARY_NAME} {version}
		</span>
	);

	const codePanel = (current: ComponentCardItem) => (
		<div className="bg-card border-border flex size-full min-h-0 flex-col overflow-hidden">
			<div className="spartan-scroll flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
				<section className="flex shrink-0 flex-col gap-2">
					<h3 className="text-sm font-semibold">
						Installation
						{versionLabel}
					</h3>
					{registry.isLoading ? (
						<p className="text-muted-foreground text-sm">Loading published registry versions…</p>
					) : registry.hasError ? (
						<p className="text-muted-foreground text-sm">
							Installation is unavailable because the registry manifest could not be loaded.
						</p>
					) : !source.componentAvailable ? (
						<p className="text-muted-foreground text-sm">
							{current.id} is not available for {REGISTRY_LIBRARY_NAME} {version}.
						</p>
					) : (
						<CodePreview
							language="sh"
							analyticsCopyKind="install_cli"
							analyticsComponentId={current.id}
							analyticsRegistryVersion={version ?? undefined}
							code={source.installCommand}
							fileName={`Install ${current.id}`}
							showLineNumbers={false}
						/>
					)}
				</section>
				<section className="flex min-h-0 flex-1 flex-col gap-2">
					<h3 className="text-sm font-semibold">
						Code
						{versionLabel}
					</h3>
					<SourceState
						status={source.status}
						errorMessage="Source could not be loaded for this version."
						className="text-muted-foreground flex min-h-72 flex-1 items-center justify-center text-sm"
					/>
					{source.status === 'ready' && (
						<CodePreview
							className="min-h-72 flex-1"
							analyticsCopyKind="component_code"
							analyticsComponentId={current.id}
							analyticsRegistryVersion={version ?? undefined}
							code={source.code}
							fileName={`${current.id}.tsx`}
						/>
					)}
				</section>
			</div>
		</div>
	);

	return (
		<Sheet open={open} onOpenChange={(next) => !next && open && onCloseRequested?.()}>
			<SheetContent
				side="bottom"
				showCloseButton={false}
				aria-label="Component full view"
				onOpenAutoFocus={(event) => {
					// Radix selects the text of a focused input; Angular's CDK dialog only focused it.
					event.preventDefault();
					const content = event.currentTarget as HTMLElement | null;
					const first = content?.querySelector<HTMLElement>(
						'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
					);
					(first ?? content)?.focus({ preventScroll: true });
				}}
				className="bg-background text-foreground flex min-h-0 flex-col gap-0 overflow-hidden p-2 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-dvh data-[side=bottom]:max-h-dvh data-[side=bottom]:w-dvw">
				<SheetTitle className="sr-only">{item?.id ?? 'Component'} full view</SheetTitle>
				{previewOnly ? (
					<SheetDescription className="sr-only">Full-screen component preview.</SheetDescription>
				) : (
					<SheetHeader className="border-border bg-background sticky top-0 z-20 flex-row items-center justify-between gap-3 p-0 pb-2">
						<div className="min-w-0">
							<SheetDescription className="sr-only">
								Preview the selected component and inspect installation and source code.
							</SheetDescription>
						</div>
						<div className="flex shrink-0 items-center gap-1">
							{isDesktop && (
								<>
									<Button
										size="sm"
										variant="outline"
										aria-label="Previous component"
										className="focus-visible:ring-ring focus-visible:ring-2"
										disabled={!canGoPrevious}
										onClick={() => requestNavigation('previous', 'header')}>
										<ChevronLeftIcon className="size-4" />
										Previous
									</Button>
									<Button
										size="sm"
										variant="outline"
										aria-label="Next component"
										className="focus-visible:ring-ring focus-visible:ring-2"
										disabled={!canGoNext}
										onClick={() => requestNavigation('next', 'header')}>
										Next
										<ChevronRightIcon className="size-4" />
									</Button>
								</>
							)}
							<Button
								size="icon-sm"
								variant="ghost"
								aria-label="Close full view"
								className="focus-visible:ring-ring size-9 focus-visible:ring-2"
								onClick={() => onCloseRequested?.()}>
								<XIcon className="size-4" />
							</Button>
						</div>
					</SheetHeader>
				)}
				{item &&
					(previewOnly ? (
						previewPanel(item)
					) : isDesktop ? (
						<div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
							<ResizablePanelGroup direction="horizontal">
								<ResizablePanel defaultSize={42} minSize={30}>
									{previewPanel(item)}
								</ResizablePanel>
								<ResizableHandle withHandle />
								<ResizablePanel defaultSize={58} minSize={28}>
									{codePanel(item)}
								</ResizablePanel>
							</ResizablePanelGroup>
						</div>
					) : (
						<Tabs defaultValue="preview" className="flex min-h-0 flex-1 flex-col overflow-hidden">
							<div className="border-border bg-background border-b p-2">
								<TabsList className="grid w-full grid-cols-2" aria-label="Full view sections">
									<TabsTrigger value="preview">Preview</TabsTrigger>
									<TabsTrigger value="code">Code</TabsTrigger>
								</TabsList>
							</div>
							<TabsContent value="preview" className="mt-0 min-h-0 overflow-hidden">
								{previewPanel(item)}
							</TabsContent>
							<TabsContent value="code" className="mt-0 min-h-0 overflow-hidden">
								{codePanel(item)}
							</TabsContent>
						</Tabs>
					))}
			</SheetContent>
		</Sheet>
	);
}
