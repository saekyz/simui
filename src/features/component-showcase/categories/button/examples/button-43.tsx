import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group';
import { ChevronDownIcon } from 'lucide-react';

export function Button43() {
	return (
		<div>
			<ButtonGroup>
				<Button className="rounded-none rounded-s-md shadow-none focus-visible:z-10" size="sm">
					Merge pull request
				</Button>
				<ButtonGroupSeparator className="bg-primary/70" />
				<Button size="sm">
					<ChevronDownIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
