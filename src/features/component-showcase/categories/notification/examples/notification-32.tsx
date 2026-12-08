import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification32() {
	function showNotification(): void {
		toast.success('Saved your changes', {
			closeButton: true,
		});
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				With close button
			</Button>
		</div>
	);
}
