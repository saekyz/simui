import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification27() {
	function showNotification(): void {
		toast('Your request is created!', {
			description: format(new Date(), "EEEE, MMMM dd 'at' hh:mm:ss a"),
		});
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				Basic
			</Button>
		</div>
	);
}
