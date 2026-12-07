import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
	isPopular: boolean;
	price: string;
}
const items: RadioItem[] = [
	{ id: 1, value: 'hobby', label: 'Hobby', isPopular: false, price: '$9/month' },
	{ id: 2, value: 'plus', label: 'Plus', isPopular: true, price: '$29/month' },
	{ id: 3, value: 'team', label: 'Team', isPopular: false, price: '$49/month' },
	{ id: 4, value: 'enterprise', label: 'Enterprise', isPopular: false, price: 'Custom' },
];

export function Radio15() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-15-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[400px]">
			<div className="flex flex-col gap-4">
				<span className="text-sm">Choose a plan</span>
				<RadioGroup className="flex flex-col justify-between gap-0 -space-y-px text-sm font-medium" defaultValue="plus">
					{items.map((item, index) => (
						<div
							key={item.id}
							className="border-input has-data-[checked=true]:border-primary/50 has-data-[checked=true]:bg-accent relative flex w-full border shadow-xs outline-none first:rounded-t-md last:rounded-b-md has-data-[checked=true]:z-10">
							<Label
								className="flex w-full items-center justify-start gap-2 p-4 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-70"
								htmlFor={uniqueId('radio-15-' + item.value)}>
								<RadioGroupItem className="gap-x-0" value={item.value} id={uniqueId('radio-15-' + item.value)}>
									<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
										<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
										<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
									</div>
								</RadioGroupItem>
								<div className="flex w-full flex-row items-center justify-between">
									<div className="flex flex-row items-center gap-2">
										<p className="text-foreground text-sm leading-none font-medium select-none">{item.label}</p>
										{item.isPopular ? <Badge>Popular</Badge> : null}
									</div>
									<span className="text-muted-foreground text-xs font-normal">{item.price}</span>
								</div>
							</Label>
						</div>
					))}
				</RadioGroup>
			</div>
		</div>
	);
}
