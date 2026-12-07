import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { breadcrumbComponents } from './breadcrumb.registry';

export function BreadcrumbPage() {
	return (
		<>
			<ComponentHeader
				name="Breadcrumb"
				description="A breadcrumb is a navigation aid that helps users keep track of their location within a website."
			/>
			<PageGrid components={breadcrumbComponents} />
		</>
	);
}
