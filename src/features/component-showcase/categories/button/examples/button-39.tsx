import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ChevronRightIcon } from 'lucide-react';

export function Button39() {
	return (
		<div>
			<ButtonGroup>
				<Button size="sm">Next</Button>
				<Button className="bg-primary/85" size="icon-sm">
					<ChevronRightIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
