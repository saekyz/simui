import { Sidebar10 } from '../examples';

export function Sidebar10PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar10 showFullscreenButton={false} />
			</div>
		</div>
	);
}
