import { Sidebar12 } from '../examples';

export function Sidebar12PreviewPage() {
	return (
		<div className="bg-background fixed inset-0 z-60 block overflow-auto">
			<div className="block min-h-svh w-full">
				<Sidebar12 showFullscreenButton={false} />
			</div>
		</div>
	);
}
