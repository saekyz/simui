import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar01 } from '../examples';

export function Sidebar01PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-01">
				<ClientOnly>
					<Sidebar01 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
