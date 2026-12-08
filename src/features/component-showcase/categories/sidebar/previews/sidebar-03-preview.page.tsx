import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar03 } from '../examples';

export function Sidebar03PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-50 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-03">
				<ClientOnly>
					<Sidebar03 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
