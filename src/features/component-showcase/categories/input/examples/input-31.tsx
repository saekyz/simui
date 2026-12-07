import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const maxLength = 50;

export function Input31() {
	const [value, setValue] = useState('');
	const computedCharacterCount = `${value.length}/${maxLength}`;
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-31">
				Input with character limit
			</Label>
			<InputGroup>
				<InputGroupInput
					id="input-31"
					type="text"
					placeholder="Type somethings..."
					maxLength={maxLength}
					ngModel={value}
					onChange={(e) => {
						const event = e.target.value;
						setValue(event);
					}}
				/>
				<InputGroupAddon align="inline-end">{computedCharacterCount}</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
