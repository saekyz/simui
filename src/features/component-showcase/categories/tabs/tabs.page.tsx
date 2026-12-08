import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { tabsComponents } from './tabs.registry';

export function TabsPage() {
	return (
		<>
			<ComponentHeader
				name="Tabs"
				description="Tabs organize content into multiple sections and allow users to navigate between them. They help display related information in a compact space without overwhelming the user."
			/>
			<PageGrid components={tabsComponents} />
		</>
	);
}
