import { Sidebar05 } from '../examples';

export function Sidebar05PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar05 showFullscreenButton={false} />
			</div>
		</div>
	);
}
