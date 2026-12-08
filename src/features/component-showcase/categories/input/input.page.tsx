import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { inputComponents } from './input.registry';

export function InputPage() {
	return (
		<>
			<ComponentHeader name="Input" description="Component for text input with various styles and validation options" />
			<PageGrid components={inputComponents} />
		</>
	);
}
