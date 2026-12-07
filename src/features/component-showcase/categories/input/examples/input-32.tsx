import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const maxLength = 10;

export function Input32() {
	const [value, setValue] = useState('');
	const computedCharacterCount = `${maxLength - value.length} characters left`;
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-32">
				Input with characters left
			</Label>
			<Input
				className="peer pe-12"
				id="input-32"
				type="text"
				placeholder="Type somethings..."
				maxLength={maxLength}
				ngModel={value}
				onChange={(e) => {
					const event = e.target.value;
					setValue(event);
				}}
			/>
			<p className="text-muted-foreground mt-2 text-xs">{computedCharacterCount}</p>
		</div>
	);
}
