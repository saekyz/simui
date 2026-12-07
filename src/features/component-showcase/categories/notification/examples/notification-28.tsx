import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification28() {
	function showNotification(): void {
		toast.success('Request is approved', {
			description: 'Your manager has approved your request.',
		});
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				Success
			</Button>
		</div>
	);
}
