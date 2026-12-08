import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { ArrowRightIcon, SearchIcon } from 'lucide-react';

export function Input23() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-23">
				Input input with icon and button
			</Label>
			<InputGroup>
				<InputGroupInput id="input-23" placeholder="Search..." />
				<InputGroupAddon>
					<SearchIcon />
				</InputGroupAddon>
				<InputGroupAddon align="inline-end">
					<InputGroupButton aria-label="Send" title="Send" size="icon-xs" variant="ghost">
						<ArrowRightIcon />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
