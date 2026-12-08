import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { CircleXIcon } from 'lucide-react';
import { useState } from 'react';

export function Input21() {
	const [value, setValue] = useState('You can clear me!');
	function clearInput(): void {
		setValue('');
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-21">
				Input with clear button
			</Label>
			<InputGroup>
				<InputGroupInput
					id="input-21"
					value={value}
					onChange={(event) => setValue(event.target.value)}
					type="text"
					placeholder="Type something"
				/>
				{value ? (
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
