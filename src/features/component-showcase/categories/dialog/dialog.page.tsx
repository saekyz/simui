import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { dialogComponents } from './dialog.registry';

export function DialogPage() {
	return (
		<>
			<ComponentHeader
				name="Dialog"
				description="A modal window that communicates information or provides actions without leaving the page. Used for additional information, user input, or directing user flow."
			/>
			<PageGrid components={dialogComponents} />
		</>
	);
}
