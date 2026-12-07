import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';

type AccordionSection =
	'primary' | 'secondary' | 'accent' | 'base' | 'card' | 'popover' | 'muted' | 'destructive' | 'border' | 'sidebar';

const COLOR_TO_SECTION_MAP: Record<string, AccordionSection> = {
	primary: 'primary',
	'primary-foreground': 'primary',
	secondary: 'secondary',
	'secondary-foreground': 'secondary',
	accent: 'accent',
	'accent-foreground': 'accent',
	background: 'base',
	foreground: 'base',
	card: 'card',
	'card-foreground': 'card',
	popover: 'popover',
	'popover-foreground': 'popover',
	muted: 'muted',
	'muted-foreground': 'muted',
	destructive: 'destructive',
	'destructive-foreground': 'destructive',
	border: 'border',
	input: 'border',
	ring: 'border',
	sidebar: 'sidebar',
	'sidebar-foreground': 'sidebar',
	'sidebar-primary': 'sidebar',
	'sidebar-primary-foreground': 'sidebar',
	'sidebar-accent': 'sidebar',
	'sidebar-accent-foreground': 'sidebar',
	'sidebar-border': 'sidebar',
	'sidebar-ring': 'sidebar',
};

export function EditorColorConfig() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly colorEditService = inject(ColorEditService);
	const currentPresetStyles = themeStorageService.currentThemeStyles;
	const scrollContainerRef = useRef<HTMLElement>(null);
	const accordionRef = useRef<HTMLElement>(null);
	const accordionItemElementsRef = useRef<HTMLElement>(null);
	const [highlightedColorKey, setHighlightedColorKey] = useState<keyof ThemeStyleProps | null>(null);
	function updateColor(colorKey: keyof ThemeStyleProps, color: string) {
		themeStorageService.changeColor(colorKey, color);
	}
	function scrollToColor(colorKey: keyof ThemeStyleProps): void {
		const section = COLOR_TO_SECTION_MAP[colorKey];
		if (!section) {
			return;
		}
		const accordion = accordionRef.current;
		const items = accordionItemElementsRef.current;
		if (!accordion || !items.length) {
			return;
		}
		// Find the section index and get the corresponding accordion item
		const sectionIndex = items.map((item) => item.nativeElement.id).indexOf(section);
		if (sectionIndex === -1 || sectionIndex >= items.length) return;
		// Open the accordion section using BrnAccordion.openItem()
		accordion.openItem(sectionIndex + 1);
		// Wait for DOM to update then scroll and highlight
		setTimeout(() => {
			const element = document.getElementById(`color-picker-${colorKey}`);
			const container = scrollContainerRef.current;
			if (element && container) {
				element.scrollIntoView({ behavior: 'smooth', block: 'center' });
				// Set highlight state via signal
				setHighlightedColorKey(colorKey);
				setTimeout(() => {
					setHighlightedColorKey(null);
				}, 2000);
			}
		}, 200);
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			const colorKey = colorEditService.editColorKey();
			if (colorKey) {
				scrollToColor(colorKey);
				colorEditService.clearEditRequest();
			}
		});
	}, []);
	return (
		<div>
			<div className="relative h-full overflow-y-auto pt-2" ref={scrollContainerRef}>
				<Accordion className="absolute w-full gap-4 px-4 pb-4" type="multiple" defaultValue={['item-1']}>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="primary"
						ref={accordionItemElementsRef}
						value="item-1">
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Primary color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-primary"
									colorKey="primary"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('primary', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-primary-foreground"
									colorKey="primary-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('primary-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="secondary"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Secondary color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-secondary"
									colorKey="secondary"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('secondary', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-secondary-foreground"
									colorKey="secondary-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('secondary-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="accent"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Accent color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-accent"
									colorKey="accent"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('accent', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-accent-foreground"
									colorKey="accent-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('accent-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="base"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Base color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-background"
									colorKey="background"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('background', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-foreground"
									colorKey="foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="card"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Card color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-card"
									colorKey="card"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('card', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-card-foreground"
									colorKey="card-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('card-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="popover"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Popover color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-popover"
									colorKey="popover"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('popover', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-popover-foreground"
									colorKey="popover-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('popover-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="muted"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Muted color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-muted"
									colorKey="muted"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('muted', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-muted-foreground"
									colorKey="muted-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('muted-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="destructive"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Destructive color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-destructive"
									colorKey="destructive"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('destructive', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-destructive-foreground"
									colorKey="destructive-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('destructive-foreground', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="border"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Border &amp; Input color</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-border"
									colorKey="border"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('border', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-input"
									colorKey="input"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('input', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-ring"
									colorKey="ring"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('ring', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="sidebar"
						ref={accordionItemRef}>
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Sidebar Colors</span>
								<ChevronDownIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
								<ChevronUpIcon
									className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
									data-slot="accordion-trigger-icon"
								/>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionContent className="[&>div]:pb-0">
							<div className="flex flex-col gap-1 border-t p-1.5">
								<sim-editor-color-picker
									id="color-picker-sidebar"
									colorKey="sidebar"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-foreground"
									colorKey="sidebar-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-foreground', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-primary"
									colorKey="sidebar-primary"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-primary', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-primary-foreground"
									colorKey="sidebar-primary-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-primary-foreground', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-accent"
									colorKey="sidebar-accent"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-accent', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-accent-foreground"
									colorKey="sidebar-accent-foreground"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-accent-foreground', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-border"
									colorKey="sidebar-border"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-border', event)}
								/>
								<sim-editor-color-picker
									id="color-picker-sidebar-ring"
									colorKey="sidebar-ring"
									highlightedColorKey={highlightedColorKey}
									currentColorStyles={currentPresetStyles()}
									onColorChange={(event) => updateColor('sidebar-ring', event)}
								/>
							</div>
						</AccordionContent>
					</AccordionItem>
				</Accordion>
			</div>
		</div>
	);
}
