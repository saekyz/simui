import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { MicIcon, SearchIcon } from 'lucide-react';

export function Input24() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-24">
				Input with inline add-ons
			</Label>
			<InputGroup>
				<InputGroupInput id="input-24" placeholder="Search..." />
				<InputGroupAddon>
					<SearchIcon />
				</InputGroupAddon>
				<InputGroupAddon align="inline-end">
					<InputGroupButton aria-label="Send" title="Send" size="icon-xs" variant="ghost">
						<MicIcon />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
