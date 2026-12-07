import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
}
const items: RadioItem[] = [
	{ id: 1, value: 'usa', label: 'USA' },
	{ id: 2, value: 'uk', label: 'UK' },
	{ id: 3, value: 'sea', label: 'SEA' },
];

export function Radio14() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-14-${id}-${suffix}`;
	}
	return (
		<div className="w-full">
			<div className="flex flex-col gap-4">
				<span className="text-sm">Server location</span>
				<RadioGroup className="grid grid-cols-3 justify-between gap-2 text-sm font-medium" defaultValue="usa">
					{items.map((item, index) => (
						<div
							key={item.id}
							className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full rounded-md border shadow-xs outline-none">
							<Label
								className="flex w-full items-center justify-start gap-2 p-3 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50"
								htmlFor={uniqueId('radio-14-' + item.value)}>
								<RadioGroupItem className="gap-x-0" value={item.value} id={uniqueId('radio-14-' + item.value)}>
									<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
										<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
										<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
									</div>
								</RadioGroupItem>
								<p className="text-foreground text-sm leading-none font-medium select-none">{item.label}</p>
							</Label>
						</div>
					))}
				</RadioGroup>
			</div>
		</div>
	);
}
