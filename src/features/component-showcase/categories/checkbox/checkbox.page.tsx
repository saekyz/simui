import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { checkBoxComponents } from './checkbox.registry';

export function CheckboxPage() {
	return (
		<>
			<ComponentHeader
				name="Checkbox"
				description="Checkboxes allow users to select one or more options from a set. They are commonly used in forms and settings to toggle values on or off."
			/>
			<PageGrid components={checkBoxComponents} />
		</>
	);
}
