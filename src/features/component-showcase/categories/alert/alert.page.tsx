import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { alertComponents } from './alert.registry';

export function AlertPage() {
	return (
		<>
			<ComponentHeader name="Alert" description="A component to display alert messages" />
			<PageGrid components={alertComponents} />
		</>
	);
}
