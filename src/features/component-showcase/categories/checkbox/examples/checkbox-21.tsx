import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useId } from 'react';

interface CheckboxItem {
	value: string;
	label: string;
	defaultChecked: boolean;
	disabled: boolean;
}
const items: CheckboxItem[] = [
	{ value: '0', label: 'Sunday', defaultChecked: false, disabled: false },
	{ value: '1', label: 'Monday', defaultChecked: true, disabled: false },
	{ value: '2', label: 'Tuesday', defaultChecked: false, disabled: true },
	{ value: '3', label: 'Wednesday', defaultChecked: false, disabled: false },
	{ value: '4', label: 'Thursday', defaultChecked: false, disabled: false },
	{ value: '5', label: 'Friday', defaultChecked: false, disabled: false },
	{ value: '6', label: 'Saturday', defaultChecked: true, disabled: false },
];

export function Checkbox21() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-21-${id}-${suffix}`;
	}
	return (
		<div className="w-fit">
			<fieldset className="space-y-4">
				<legend className="text-foreground text-sm leading-none font-medium">Days of the week</legend>
				<div className="flex gap-1.5">
					{items.map((item, index) => (
						<Label
							key={item.value}
							className="border-input has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary has-data-[state=checked]:text-primary-foreground has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex size-9 cursor-pointer flex-col items-center justify-center gap-3 rounded-full border text-center shadow-xs transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50 motion-reduce:transition-none"
							htmlFor={uniqueId('checkbox' + item.label)}>
							<Checkbox
								className="sr-only after:absolute after:inset-0"
								id={uniqueId('checkbox' + item.label)}
								disabled={item.disabled}
								checked={item.defaultChecked}
							/>
							<span
								className={cn('text-sm font-medium', { 'text-destructive': item.value === '0' })}
								aria-hidden="true">
								{item.label[0]}
							</span>
							<span className="sr-only">{item.label}</span>
						</Label>
					))}
				</div>
			</fieldset>
		</div>
	);
}
