import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input18() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-18">
				Input with end button
			</Label>
			<ButtonGroup className="w-full">
				<InputGroup>
					<InputGroupInput id="input-18" type="text" placeholder="Email" />
				</InputGroup>
				<Button variant="outline" aria-label="Send" align="end">
					Send
				</Button>
			</ButtonGroup>
		</div>
	);
}
