import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar12 } from '../examples';

export function Sidebar12PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-12">
				<ClientOnly>
					<Sidebar12 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
