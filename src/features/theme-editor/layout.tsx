import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { RadiusSlider } from '@/features/theme-editor/radius-slider';
import { ShadowConfig } from '@/features/theme-editor/shadow-config';
import { SpacingSlider } from '@/features/theme-editor/spacing-slider';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { useRef } from 'react';

export function ThemeLayout() {
	const layoutScrollContainerRef = useRef<HTMLDivElement>(null);
	return (
		<>
			<div className="relative h-full overflow-y-auto pt-2" ref={layoutScrollContainerRef}>
				<Accordion className="absolute w-full gap-4 px-4 pb-4" type="multiple" defaultValue={['item-1']}>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="radius"
						value="item-1">
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Radius</span>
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
						<AccordionContent className="data-[state=open]:h-fit [&>div]:pb-0">
							<div className="border-t p-4">
								<RadiusSlider />
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="spacing">
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Spacing</span>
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
						<AccordionContent className="data-[state=open]:h-fit [&>div]:pb-0">
							<div className="border-t p-4">
								<SpacingSlider />
							</div>
						</AccordionContent>
					</AccordionItem>
					<AccordionItem
						className="has-focus-visible:ring-ring/50 rounded-md border has-focus-visible:ring-[3px] has-focus-visible:outline-none"
						id="shadow">
						<AccordionPrimitive.Header className="flex">
							<AccordionPrimitive.Trigger
								className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent p-3 text-start text-sm font-medium transition-all outline-none focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
								data-slot="accordion-trigger">
								<span className="text-sm leading-6">Shadow</span>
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
						<AccordionContent className="data-[state=open]:h-fit [&>div]:pb-0">
							<div className="border-t p-4">
								<ShadowConfig />
							</div>
						</AccordionContent>
					</AccordionItem>
				</Accordion>
			</div>
		</>
	);
}
