import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar04 } from '../examples';

export function Sidebar04PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<ClientOnly>
					<Sidebar04 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
