import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification30() {
	function showNotification() {
		const promise = new Promise<{
			name: string;
		}>((resolve, reject) =>
			setTimeout(() => {
				if (Math.random() > 0.5) {
					resolve({ name: '20 images' });
				} else {
					reject();
				}
			}, 1500),
		);
		toast.promise(promise, {
			loading: 'Uploading...',
			success: (data) => {
				return 'Successfully uploaded ' + data.name;
			},
			error: 'Error... :( Try again!',
		});
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				Upload images
			</Button>
		</div>
	);
}
