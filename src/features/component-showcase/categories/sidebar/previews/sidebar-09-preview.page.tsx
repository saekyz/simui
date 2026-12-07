import { Sidebar09 } from '../examples';

export function Sidebar09PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar09 showFullscreenButton={false} />
			</div>
		</div>
	);
}
