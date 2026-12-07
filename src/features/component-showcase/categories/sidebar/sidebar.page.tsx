import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { sidebarComponents } from './sidebar.registry';

const SIDEBAR_PREVIEW_CLASS =
	'**:data-[slot=sidebar-container]:absolute **:data-[slot=sidebar-container]:h-full **:data-[slot=sidebar-wrapper]:relative **:data-[slot=sidebar-wrapper]:mx-auto **:data-[slot=sidebar-wrapper]:aspect-[16/10] **:data-[slot=sidebar-wrapper]:min-h-0 **:data-[slot=sidebar-wrapper]:w-full **:data-[slot=sidebar-wrapper]:overflow-hidden **:data-[slot=sidebar-wrapper]:rounded-md **:data-[slot=sidebar-wrapper]:border [&_[data-testid=component-preview-animation-host]>*]:w-full [&_[data-slot=sidebar]]:h-auto [&_[data-slot=component-card]>.contents>*]:w-full';

export function SidebarPage() {
	return (
		<>
			<ComponentHeader
				name="Sidebar"
				description="Sidebar components for application navigation, workspaces, and collapsible layouts."
			/>
			<PageGrid
				className={SIDEBAR_PREVIEW_CLASS}
				fullViewPreviewClass={SIDEBAR_PREVIEW_CLASS}
				components={sidebarComponents}
			/>
		</>
	);
}
