import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { notificationComponents } from './notification.registry';

export function NotificationPage() {
	return (
		<>
			<ComponentHeader name="Notification" description="A component to display notification messages" />
			<PageGrid components={notificationComponents} />
		</>
	);
}
