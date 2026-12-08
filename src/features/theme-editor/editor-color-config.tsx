import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { EditorColorPicker } from '@/features/theme-editor/editor-color-picker';
import { useColorEditStore } from '@core/services/color-edit.store';
import { useCurrentThemeStyles, useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemeStyleProps } from '@shared/types/theme';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { useCallback, useEffect, useRef, useState } from 'react';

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

const SECTIONS: { id: AccordionSection; label: string; keys: (keyof ThemeStyleProps)[] }[] = [
	{ id: 'primary', label: 'Primary color', keys: ['primary', 'primary-foreground'] },
	{ id: 'secondary', label: 'Secondary color', keys: ['secondary', 'secondary-foreground'] },
	{ id: 'accent', label: 'Accent color', keys: ['accent', 'accent-foreground'] },
	{ id: 'base', label: 'Base color', keys: ['background', 'foreground'] },
	{ id: 'card', label: 'Card color', keys: ['card', 'card-foreground'] },
	{ id: 'popover', label: 'Popover color', keys: ['popover', 'popover-foreground'] },
	{ id: 'muted', label: 'Muted color', keys: ['muted', 'muted-foreground'] },
	{ id: 'destructive', label: 'Destructive color', keys: ['destructive', 'destructive-foreground'] },
	{ id: 'border', label: 'Border & Input color', keys: ['border', 'input', 'ring'] },
	{
		id: 'sidebar',
		label: 'Sidebar Colors',
		keys: [
			'sidebar',
			'sidebar-foreground',
			'sidebar-primary',
			'sidebar-primary-foreground',
			'sidebar-accent',
			'sidebar-accent-foreground',
			'sidebar-border',
			'sidebar-ring',
		],
	},
];

const TRIGGER_CLASS =
	'focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none';

export function EditorColorConfig() {
	const changeColor = useThemeStorageStore((s) => s.changeColor);
	const editColorKey = useColorEditStore((s) => s.editColorKey);
	const clearEditRequest = useColorEditStore((s) => s.clearEditRequest);
	const currentPresetStyles = useCurrentThemeStyles();
	const scrollContainerRef = useRef<HTMLDivElement>(null);
	const [openSections, setOpenSections] = useState<string[]>(['primary']);
	const [highlightedColorKey, setHighlightedColorKey] = useState<keyof ThemeStyleProps | null>(null);

	const updateColor = useCallback(
		(colorKey: keyof ThemeStyleProps, color: string) => changeColor(colorKey, color),
		[changeColor],
	);

	useEffect(() => {
		if (!editColorKey) return;
		clearEditRequest();
		const section = COLOR_TO_SECTION_MAP[editColorKey];
		if (!section) return;
		setOpenSections((open) => (open.includes(section) ? open : [...open, section]));
		// Wait for DOM to update then scroll and highlight
		const timers: ReturnType<typeof setTimeout>[] = [];
		timers.push(
			setTimeout(() => {
				const element = document.getElementById(`color-picker-${editColorKey}`);
				if (element && scrollContainerRef.current) {
					element.scrollIntoView({ behavior: 'smooth', block: 'center' });
					setHighlightedColorKey(editColorKey);
					timers.push(setTimeout(() => setHighlightedColorKey(null), 2000));
				}
			}, 200),
		);
		return () => timers.forEach(clearTimeout);
	}, [editColorKey, clearEditRequest]);

	return (
		<>
			<div className="relative h-full overflow-y-auto pt-2" ref={scrollContainerRef}>
				<Accordion
					className="absolute w-full gap-4 px-4 pb-4"
					type="multiple"
					value={openSections}
					onValueChange={setOpenSections}>
					{SECTIONS.map((section) => (
						<AccordionItem
							key={section.id}
							id={section.id}
							value={section.id}
							className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none">
							<AccordionPrimitive.Header className="flex">
								<AccordionPrimitive.Trigger className={TRIGGER_CLASS} data-slot="accordion-trigger">
									<span className="text-sm leading-6">{section.label}</span>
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
									{section.keys.map((key) => (
										<EditorColorPicker
											key={key}
											id={`color-picker-${key}`}
											colorKey={key}
											highlightedColorKey={highlightedColorKey}
											currentColorStyles={currentPresetStyles}
											colorChange={(value) => updateColor(key, value)}
										/>
									))}
								</div>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</>
	);
}
