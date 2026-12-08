import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification31() {
	function showNotification(): void {
		toast.success('Saved your changes', { position: 'bottom-center' });
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				Bottom center
			</Button>
		</div>
	);
}
