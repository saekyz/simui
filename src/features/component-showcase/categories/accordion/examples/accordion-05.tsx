import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import {
	ChevronDownIcon,
	ChevronUpIcon,
	GroupIcon,
	LaptopIcon,
	ServerCogIcon,
	ZapIcon,
	type LucideIcon,
} from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';

interface AccordionItemData {
	id: string;
	icon: LucideIcon;
	title: string;
	content: string;
}
const items: AccordionItemData[] = [
	{
		id: 'acc-05-1',
		icon: GroupIcon,
		title: 'Why choose SimUI?',
		content:
			'SimUI offers a carefully crafted component library that balances aesthetics with functionality. Built on Angular and Spartan UI, it provides a solid foundation for modern web applications.',
	},
	{
		id: 'acc-05-2',
		icon: LaptopIcon,
		title: 'Is it developer-friendly?',
		content:
			'Absolutely. SimUI components are designed with a consistent API, comprehensive documentation, and ready-to-use examples to make implementation straightforward and intuitive.',
	},
	{
		id: 'acc-05-3',
		icon: ServerCogIcon,
		title: 'Can I customize it?',
		content:
			'Yes. With Tailwind CSS integration, SimUI components can be easily styled to match your brand.  The underlying architecture supports theming and allows for component variants with minimal effort.',
	},
	{
		id: 'acc-05-4',
		icon: ZapIcon,
		title: 'What about performance?',
		content:
			"SimUI is built with performance in mind. Components are lightweight, tree-shakable, and optimized  for modern browsers. They're designed to maintain responsiveness even in complex applications.",
	},
];

export function Accordion05() {
	return (
		<div className="w-full max-w-[600px]">
			<div className="space-y-4">
				<h2 className="text-xl font-bold">W/ icon and chevron</h2>
				<Accordion type="single">
					{items.map((item, index) => (
						<AccordionItem key={item.id}>
							<AccordionPrimitive.Header className="flex">
								<AccordionPrimitive.Trigger
									className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! **:data-[slot=accordion-support-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-support-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
									data-slot="accordion-trigger">
									<item.icon className="pointer-events-none me-2 shrink-0" data-slot="accordion-support-icon" />{' '}
									{item.title}{' '}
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
							<AccordionContent className="pl-6">{item.content}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</div>
	);
}
