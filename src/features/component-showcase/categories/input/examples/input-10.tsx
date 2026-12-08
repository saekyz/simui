import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { MailIcon } from 'lucide-react';

export function Input10() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-10">
				Input with end icon
			</Label>
			<InputGroup>
				<InputGroupInput id="input-10" type="text" placeholder="Email" />
				<InputGroupAddon>
					<MailIcon />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
