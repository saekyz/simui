import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar09 } from '../examples';

export function Sidebar09PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-50 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-09">
				<ClientOnly>
					<Sidebar09 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
