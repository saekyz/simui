import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { paginationComponents } from './pagination.registry';

export function PaginationPage() {
	return (
		<>
			<ComponentHeader name="Pagination" description="Component for pagination with various styles and options" />
			<PageGrid components={paginationComponents} />
		</>
	);
}
