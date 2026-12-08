import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar13 } from '../examples';

export function Sidebar13PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-50 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-13">
				<ClientOnly>
					<Sidebar13 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
