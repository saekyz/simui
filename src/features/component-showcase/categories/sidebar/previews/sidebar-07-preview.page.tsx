import { Sidebar07 } from '../examples';

export function Sidebar07PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar07 showFullscreenButton={false} />
			</div>
		</div>
	);
}
