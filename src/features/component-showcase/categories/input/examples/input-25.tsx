import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { maskitoNumber, maskitoParseNumber } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { MinusIcon, PlusIcon } from 'lucide-react';

const form = new FormGroup({
	control: new FormControl('2048'),
});
const numberMaskedInput = maskitoNumber({
	maximumFractionDigits: 2,
	thousandSeparator: ',',
	decimalSeparator: '.',
});

export function Input25() {
	// TODO toSignal: private readonly formValueChange = toSignal(this.form.valueChanges);
	const maskitoRef = useMaskito({ options: numberMaskedInput });
	const isDecreaseDisabled = formValueChange?.control === '0';
	function descreaseValue(): void {
		const currentValue = form.get('control')?.value ?? '';
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value > 0) {
			const newValue = value - 1;
			form.get('control')?.setValue(newValue.toString());
		}
	}
	function increaseValue(): void {
		const currentValue = form.get('control')?.value ?? '';
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value >= 0) {
			const newValue = value + 1;
			form.get('control')?.setValue(newValue.toString());
		} else if (currentValue === '') {
			form.get('control')?.setValue('1');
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
						formControlName="control"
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
