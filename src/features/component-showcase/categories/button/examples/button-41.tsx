import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group';
import { ChevronDownIcon, PinIcon } from 'lucide-react';

export function Button41() {
	return (
		<div>
			<ButtonGroup>
				<Button size="sm">
					<ChevronDownIcon />
				</Button>
				<ButtonGroupSeparator className="bg-primary/70" />
				<Button size="sm">
					<PinIcon className="opacity-60" /> Pinned
				</Button>
			</ButtonGroup>
		</div>
	);
}
