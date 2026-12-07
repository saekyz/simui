import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Notification29() {
	// TODO inject: private readonly datePipe = inject(DatePipe);
	function showNotification(): void {
		toast('Event has been created', {
			action: {
				label: 'Undo',
				onClick: () => console.log('Undo'),
			},
		});
	}
	return (
		<div>
			<Button className="h-8" variant="outline" size="sm" onClick={() => showNotification()}>
				Action
			</Button>
		</div>
	);
}
