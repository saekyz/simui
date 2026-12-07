import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { SendIcon } from 'lucide-react';

export function Input16() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-16">
				Input with end inline button
			</Label>
			<InputGroup>
				<InputGroupInput id="input-16" type="text" placeholder="Email" />
				<InputGroupAddon align="inline-end">
					<InputGroupButton aria-label="Send" title="Send" size="icon-xs" variant="ghost">
						<SendIcon />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
