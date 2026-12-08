import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { popoverComponents } from './popover.registry';

export function PopoverPage() {
	return (
		<>
			<ComponentHeader
				name="Popover"
				description="A popover is a transient UI element that displays contextual information or actions when triggered by user interaction."
			/>
			<PageGrid components={popoverComponents} />
		</>
	);
}
