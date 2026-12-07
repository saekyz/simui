import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { radioComponents } from './radio.registry';

export function RadioPage() {
	return (
		<>
			<ComponentHeader
				name="Radio"
				description="A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time."
			/>
			<PageGrid components={radioComponents} />
		</>
	);
}
