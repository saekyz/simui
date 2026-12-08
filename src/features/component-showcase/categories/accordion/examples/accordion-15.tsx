import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface AccordionItemData {
	id: string;
	title: string;
	content: string;
}
const items: AccordionItemData[] = [
	{
		id: 'acc-15-1',
		title: 'Why choose SimUI?',
		content:
			'SimUI offers a carefully crafted component library that balances aesthetics with functionality. Built on Angular and Spartan UI, it provides a solid foundation for modern web applications.',
	},
	{
		id: 'acc-15-2',
		title: 'Is it developer-friendly?',
		content:
			'Absolutely. SimUI components are designed with a consistent API, comprehensive documentation, and ready-to-use examples to make implementation straightforward and intuitive.',
	},
	{
		id: 'acc-15-3',
		title: 'Can I customize it?',
		content:
			'Yes. With Tailwind CSS integration, SimUI components can be easily styled to match your brand.  The underlying architecture supports theming and allows for component variants with minimal effort.',
	},
	{
		id: 'acc-15-4',
		title: 'What about performance?',
		content:
			"SimUI is built with performance in mind. Components are lightweight, tree-shakable, and optimized  for modern browsers. They're designed to maintain responsiveness even in complex applications.",
	},
];

export function Accordion15() {
	return (
		<div className="w-full max-w-[600px]">
			<div className="space-y-4">
				<h2 className="text-xl font-bold">Table W/ chevron</h2>
				<Accordion className="rounded-lg border" type="single">
					{items.map((item, index) => (
						<AccordionItem key={index} className="border-b px-4 last:border-b-0">
							<AccordionTrigger>{item.title}</AccordionTrigger>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</div>
	);
}
