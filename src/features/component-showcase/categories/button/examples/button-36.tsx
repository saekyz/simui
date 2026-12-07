import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { QrCodeIcon } from 'lucide-react';

export function Button36() {
	return (
		<div>
			<ButtonGroup>
				<Button size="icon-sm">
					<QrCodeIcon />
				</Button>
				<Button size="sm">Sign in</Button>
			</ButtonGroup>
		</div>
	);
}
