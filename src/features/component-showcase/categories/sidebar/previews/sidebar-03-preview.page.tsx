import { ClientOnly } from '@/shared/components/client-only';
import { Sidebar03 } from '../examples';

export function Sidebar03PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<ClientOnly>
					<Sidebar03 showFullscreenButton={false} />
				</ClientOnly>
			</div>
		</div>
	);
}
