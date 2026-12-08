import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { maskitoNumber, maskitoParseNumber } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

const numberMaskedInput = maskitoNumber({
	maximumFractionDigits: 2,
	thousandSeparator: ',',
	decimalSeparator: '.',
});

export function Input25() {
	const [control, setControl] = useState('2048');
	const maskitoRef = useMaskito({ options: numberMaskedInput });
	const isDecreaseDisabled = control === '0';
	function descreaseValue(): void {
		const currentValue = control;
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value > 0) {
			const newValue = value - 1;
			setControl(newValue.toString());
		}
	}
	function increaseValue(): void {
		const currentValue = control;
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value >= 0) {
			const newValue = value + 1;
			setControl(newValue.toString());
		} else if (currentValue === '') {
			setControl('1');
		}
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-25">
				Number input with plus/minus buttons
			</Label>
			<ButtonGroup className="w-full">
				<Button variant="outline" size="icon" disabled={isDecreaseDisabled} onClick={() => descreaseValue()}>
					<MinusIcon />
				</Button>
				<InputGroup>
					<InputGroupInput
						className="text-center"
						id="input-25"
						type="text"
						value={control}
						onInput={(event) => setControl(event.currentTarget.value)}
						onChange={() => undefined}
						ref={maskitoRef}
					/>
				</InputGroup>
				<Button variant="outline" size="icon" onClick={() => increaseValue()}>
					<PlusIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
