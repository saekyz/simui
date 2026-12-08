import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar02 } from '../examples';

export function Sidebar02PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-02">
				<ClientOnly>
					<Sidebar02 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
