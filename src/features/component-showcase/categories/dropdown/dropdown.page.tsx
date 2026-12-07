import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { dropdownComponents } from './dropdown.registry';

export function DropdownPage() {
	return (
		<>
			<ComponentHeader
				name="Dropdown"
				description="A dropdown menu that displays a list of options for the user to choose from."
			/>
			<PageGrid components={dropdownComponents} />
		</>
	);
}
