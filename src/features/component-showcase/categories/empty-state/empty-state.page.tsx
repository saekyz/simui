import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { emptyStateComponents } from './empty-state.registry';

export function EmptyStatePage() {
	return (
		<>
			<ComponentHeader
				name="Empty State"
				description="Help users take the next step with empty states for projects, search results, teams, and integrations."
			/>
			<PageGrid components={emptyStateComponents} />
		</>
	);
}
