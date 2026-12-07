import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { SquareArrowOutUpRightIcon } from 'lucide-react';

export function Button37() {
	return (
		<div>
			<ButtonGroup>
				<Button variant="outline" size="sm">
					Button
				</Button>
				<Button variant="outline" size="icon-sm">
					<SquareArrowOutUpRightIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
