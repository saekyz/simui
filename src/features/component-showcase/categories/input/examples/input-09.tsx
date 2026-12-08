import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { AtSignIcon } from 'lucide-react';

export function Input09() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-09">
				Input with start icon
			</Label>
			<InputGroup>
				<InputGroupInput id="input-09" type="text" placeholder="Email" />
				<InputGroupAddon>
					<AtSignIcon />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
