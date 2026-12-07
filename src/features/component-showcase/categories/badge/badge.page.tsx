import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { badgeComponents } from './badge.registry';

export function BadgePage() {
	return (
		<>
			<ComponentHeader
				name="Badge"
				description="Badges help highlight important information, such as notifications or new and unread messages."
			/>
			<PageGrid components={badgeComponents} />
		</>
	);
}
