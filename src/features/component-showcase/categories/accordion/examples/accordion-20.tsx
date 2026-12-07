import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import {
	ChevronDownIcon,
	ChevronUpIcon,
	FlaskConicalIcon,
	GaugeIcon,
	GroupIcon,
	HandshakeIcon,
	LaptopIcon,
	PackageCheckIcon,
	PaletteIcon,
	PuzzleIcon,
	PyramidIcon,
	RatioIcon,
	ServerCogIcon,
	ZapIcon,
	type LucideIcon,
} from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';

interface AccordionSubItem {
	id: string;
	icon: LucideIcon;
	title: string;
	content: string;
}

interface AccordionItemData {
	id: string;
	title: string;
	icon: LucideIcon;
	subItem: AccordionSubItem[];
}
const items: AccordionItemData[] = [
	{
		id: 'acc-20-item1',
		title: 'Why choose SimUI?',
		icon: GroupIcon,
		subItem: [
			{
				id: 'acc-20-subItem1',
				icon: PyramidIcon,
				title: 'Modern Architecture',
				content:
					'SimUI is built on Angular and Spartan UI, providing a robust foundation with the latest web standards. Its architecture ensures scalability and future-proofing for enterprise applications.',
			},
			{
				id: 'acc-20-subItem2',
				icon: RatioIcon,
				title: 'Design Philosophy',
				content:
					'We balanced aesthetics with functionality to create components that are visually appealing yet highly practical. Every design decision prioritizes both user experience and developer ergonomics.',
			},
		],
	},
	{
		id: 'acc-20-item2',
		title: 'Is it developer-friendly?',
		icon: LaptopIcon,
		subItem: [
			{
				id: 'acc-20-subItem3',
				icon: FlaskConicalIcon,
				title: 'Developer Experience',
				content:
					'With consistent APIs across all components, comprehensive TypeScript support, and detailed documentation, SimUI reduces the learning curve and accelerates development velocity.',
			},
			{
				id: 'acc-20-subItem4',
				icon: HandshakeIcon,
				title: 'Tooling & Integration',
				content:
					'SimUI seamlessly integrates with the Angular ecosystem and popular development tools. CLI generators, DevTools extensions, and linting rules are available to enhance your workflow.',
			},
		],
	},
	{
		id: 'acc-20-item3',
		title: 'Can I customize it?',
		icon: ServerCogIcon,
		subItem: [
			{
				id: 'acc-20-subItem5',
				icon: PaletteIcon,
				title: 'Theming System',
				content:
					"SimUI's powerful theming system leverages Tailwind CSS to enable comprehensive styling options. Define your brand colors, typography, and other design tokens in one place to affect the entire system.",
			},
			{
				id: 'acc-20-subItem6',
				icon: PuzzleIcon,
				title: 'Component Variants',
				content:
					"Create custom variants of any component with minimal effort. SimUI's architecture allows you to extend existing components without duplicating code, making maintenance straightforward.",
			},
		],
	},
	{
		id: 'acc-20-item4',
		title: 'What about performance?',
		icon: ZapIcon,
		subItem: [
			{
				id: 'acc-20-subItem7',
				icon: GaugeIcon,
				title: 'Runtime Efficiency',
				content:
					'SimUI components are designed for minimal runtime overhead. With careful optimization of change detection, rendering processes, and DOM interactions, your application remains responsive even at scale.',
			},
			{
				id: 'acc-20-subItem8',
				icon: PackageCheckIcon,
				title: 'Bundle Optimization',
				content:
					'All components are fully tree-shakable and lazy-loadable, ensuring your application only includes what it needs. This results in smaller bundles, faster loading times, and improved initial rendering.',
			},
		],
	},
];

export function Accordion20() {
	return (
		<div className="w-full max-w-[600px]">
			<div className="space-y-4">
				<h2 className="text-xl font-bold">Multi-level W/ icon</h2>
				<Accordion type="single">
					{items.map((item, index) => (
						<AccordionItem key={index}>
							<AccordionPrimitive.Header className="flex">
								<AccordionPrimitive.Trigger
									className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! **:data-[slot=accordion-support-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-support-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-label]:me-auto motion-reduce:transition-none"
									data-slot="accordion-trigger">
									<ChevronDownIcon
										className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
										data-slot="accordion-trigger-icon"
									/>
									<ChevronUpIcon
										className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
										data-slot="accordion-trigger-icon"
									/>
									<item.icon className="pointer-events-none ms-2 me-1 shrink-0" data-slot="accordion-support-icon" />
									<span className="ms-2" data-slot="accordion-trigger-label">
										{item.title}
									</span>
								</AccordionPrimitive.Trigger>
							</AccordionPrimitive.Header>
							<AccordionContent className="has-data-[state=open]:h-auto! data-[state=closed]:h-0! [&>div]:pb-0!">
								<Accordion className="border-t" type="single">
									{item.subItem.map((subItem, index) => (
										<AccordionItem key={subItem.id}>
											<AccordionPrimitive.Header className="flex ps-6 pe-4">
												<AccordionPrimitive.Trigger
													className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! **:data-[slot=accordion-support-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-support-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-label]:me-auto motion-reduce:transition-none"
													data-slot="accordion-trigger">
													<ChevronDownIcon
														className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
														data-slot="accordion-trigger-icon"
													/>
													<ChevronUpIcon
														className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
														data-slot="accordion-trigger-icon"
													/>
													<subItem.icon
														className="pointer-events-none ms-2 me-1 shrink-0"
														data-slot="accordion-support-icon"
													/>
													<span className="ms-2" data-slot="accordion-trigger-label">
														{subItem.title}
													</span>
												</AccordionPrimitive.Trigger>
											</AccordionPrimitive.Header>
											<AccordionContent className="pl-12">{subItem.content}</AccordionContent>
										</AccordionItem>
									))}
								</Accordion>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</div>
	);
}
