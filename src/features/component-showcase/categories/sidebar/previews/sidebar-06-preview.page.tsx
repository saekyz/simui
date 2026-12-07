import { Sidebar06 } from '../examples';

export function Sidebar06PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar06 showFullscreenButton={false} />
			</div>
		</div>
	);
}
