import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { colorPickerComponents } from './color-picker.registry';

export function ColorPickerPage() {
	return (
		<>
			<ComponentHeader
				name="Color Picker"
				description="A solid color picker with saturation, hue, opacity, formats, and presets."
			/>
			<PageGrid components={colorPickerComponents} />
		</>
	);
}
