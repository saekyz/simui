import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId, useState } from 'react';

export function Radio20() {
	const id = useId();
	const [value, setValue] = useState<'month' | 'year'>('month');
	function uniqueId(suffix: string): string {
		return `radio-20-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[300px]">
			<div className="bg-input/50 inline-flex h-9 w-full rounded-md p-0.5">
				<RadioGroup
					className="group after:bg-background relative grid w-full grid-cols-[1fr_1fr] gap-0 text-sm font-medium after:absolute after:inset-y-0 after:w-1/2 after:rounded-sm after:transition-[translate,box-shadow] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=month]:after:translate-x-0 data-[state=year]:after:translate-x-full after:motion-reduce:transition-none"
					data-state={value}
					ngModel={value}
					onValueChange={(event) => {
						setValue(event);
					}}>
					<Label
						className="has-data-[checked=false]:text-muted-foreground/70 z-10 flex items-center justify-center px-3 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50"
						htmlFor={uniqueId('radio-20-month')}>
						Bill Monthly <RadioGroupItem className="hidden" value="month" id={uniqueId('radio-20-month')} />
					</Label>
					<Label
						className="has-data-[checked=false]:text-muted-foreground/70 z-10 flex items-center justify-center px-3 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50"
						htmlFor={uniqueId('radio-20-year')}>
						<span>
							Bill Yearly <span className="group-has-data-[state=year]:text-emerald-600">-20%</span>
						</span>
						<RadioGroupItem className="hidden" value="year" id={uniqueId('radio-20-year')} />
					</Label>
				</RadioGroup>
			</div>
		</div>
	);
}
