import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { avatarComponents } from './avatar.registry';

export function AvatarPage() {
	return (
		<>
			<ComponentHeader name="Avatar" description="A component to show user profile pictures" />
			<PageGrid components={avatarComponents} />
		</>
	);
}
