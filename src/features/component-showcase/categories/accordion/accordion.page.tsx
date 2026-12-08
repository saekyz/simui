import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { accordionComponents } from './accordion.registry';

export function AccordionPage() {
	return (
		<>
			<ComponentHeader
				name="Accordion"
				description="A collapsible content panel that allows users to toggle between showing and hiding sections of related content, helping to organize information in a compact, expandable interface."
			/>
			<PageGrid components={accordionComponents} />
		</>
	);
}
