import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { FlipHorizontalIcon, FlipVerticalIcon } from 'lucide-react';

export function Button31() {
	return (
		<div>
			<ButtonGroup>
				<Button variant="outline" size="icon">
					<FlipHorizontalIcon />
				</Button>
				<Button variant="outline" size="icon">
					<FlipVerticalIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
