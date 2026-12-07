import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { CircleXIcon } from 'lucide-react';

const form = new FormGroup({
	something: new FormControl('You can clear me!'),
});

export function Input21() {
	function clearInput(): void {
		form.get('something')?.setValue('');
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-21">
				Input with clear button
			</Label>
			<InputGroup>
				<InputGroupInput id="input-21" formControlName="something" type="text" placeholder="Type something" />
				{!!form.get('something')?.value ? (
					<InputGroupAddon align="inline-end">
						<InputGroupButton
							aria-label="Send"
							title="Send"
							size="icon-xs"
							variant="ghost"
							onClick={() => clearInput()}>
							<CircleXIcon />
						</InputGroupButton>
					</InputGroupAddon>
				) : null}
			</InputGroup>
		</div>
	);
}
