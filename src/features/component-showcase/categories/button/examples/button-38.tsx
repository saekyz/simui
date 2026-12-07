import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ChevronLeftIcon } from 'lucide-react';

export function Button38() {
	return (
		<div>
			<ButtonGroup>
				<Button className="bg-primary/85" size="icon-sm">
					<ChevronLeftIcon />
				</Button>
				<Button size="sm">Previous</Button>
			</ButtonGroup>
		</div>
	);
}
