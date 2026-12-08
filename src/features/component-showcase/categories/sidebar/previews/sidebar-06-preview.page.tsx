import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar06 } from '../examples';

export function Sidebar06PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-06">
				<ClientOnly>
					<Sidebar06 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
