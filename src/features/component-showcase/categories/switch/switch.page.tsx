import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { switchComponents } from './switch.registry';

export function SwitchPage() {
	return (
		<>
			<ComponentHeader name="Switch" description="A switch is a toggle that can be either on or off." />
			<PageGrid components={switchComponents} />
		</>
	);
}
