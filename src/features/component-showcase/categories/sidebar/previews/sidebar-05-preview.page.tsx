import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar05 } from '../examples';

export function Sidebar05PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-50 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-05">
				<ClientOnly>
					<Sidebar05 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
