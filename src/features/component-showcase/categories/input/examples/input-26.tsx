import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { maskitoNumber, maskitoParseNumber } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { ChevronDownIcon, ChevronUpIcon, EuroIcon } from 'lucide-react';

const form = new FormGroup({
	control: new FormControl('99.00'),
});
const numberMaskedInput = maskitoNumber({
	maximumFractionDigits: 2,
	thousandSeparator: ',',
	decimalSeparator: '.',
});

export function Input26() {
	// TODO toSignal: protected readonly formValueChange = toSignal(this.form.valueChanges);
	const maskitoRef = useMaskito({ options: numberMaskedInput });
	const isDecreaseDisabled = formValueChange?.control === '0';
	function descreaseValue(): void {
		const currentValue = form.get('control')?.value ?? '';
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value > 0) {
			const newValue = value - 1;
			form.get('control')?.setValue(newValue.toFixed(2));
		}
	}
	function increaseValue(): void {
		const currentValue = form.get('control')?.value ?? '';
		const value = maskitoParseNumber(currentValue);
		if (!Number.isNaN(value) && value >= 0) {
			const newValue = value + 1;
			form.get('control')?.setValue(newValue.toFixed(2));
		} else if (currentValue === '') {
			form.get('control')?.setValue('1');
		}
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-26">
				Number input with chevrons
			</Label>
			<div className="relative">
				<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
					<EuroIcon className="size-4" />
				</div>
				<Input
					className="z-20 flex overflow-hidden ps-8 pe-8"
					id="input-26"
					type="text"
					formControlName="control"
					ref={maskitoRef}
				/>
				<div className="absolute inset-y-0 end-0 mr-px flex flex-col items-center justify-between overflow-hidden rounded-md py-px pr-px pl-1.5">
					<button
						className="border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center rounded-tr-md border border-t-0 border-r-0 text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
						onClick={() => increaseValue()}>
						<ChevronUpIcon className="size-3" />
					</button>
					<button
						className="border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center rounded-br-md border border-r-0 border-b-0 text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
						disabled={isDecreaseDisabled}
						onClick={() => descreaseValue()}>
						<ChevronDownIcon className="size-3" />
					</button>
				</div>
			</div>
		</div>
	);
}
