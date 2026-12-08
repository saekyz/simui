import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar11 } from '../examples';

export function Sidebar11PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full" data-component-id="sidebar-11">
				<ClientOnly>
					<Sidebar11 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
