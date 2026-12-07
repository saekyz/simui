import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { selectComponents } from './select.registry';

export function SelectPage() {
	return (
		<>
			<ComponentHeader name="Select" description="Select component." />
			<PageGrid components={selectComponents} />
		</>
	);
}
