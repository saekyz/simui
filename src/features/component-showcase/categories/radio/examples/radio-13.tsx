import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
}
const items: RadioItem[] = [
	{ id: 1, value: '2cpu', label: '2 CPU' },
	{ id: 2, value: '4cpu', label: '4 CPU' },
	{ id: 3, value: '6cpu', label: '6 CPU' },
	{ id: 4, value: '8cpu', label: '8 CPU' },
	{ id: 5, value: '10cpu', label: '10 CPU' },
	{ id: 6, value: '12cpu', label: '12 CPU' },
];

export function Radio13() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-13-${id}-${suffix}`;
	}
	return (
		<div className="w-full">
			<div className="flex flex-col gap-4">
				<span className="text-sm">CPU Cores Option:</span>
				<RadioGroup className="grid grid-cols-3 justify-between gap-2 text-sm font-medium" defaultValue="2cpu">
					{items.map((item, index) => (
						<div
							key={item.id}
							className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full rounded-md border shadow-xs outline-none">
							<Label
								className="flex w-full flex-col items-center justify-between px-2 py-3 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50"
								htmlFor={uniqueId('radio-13-' + item.value)}>
								<div>
									<p className="text-foreground text-sm leading-none font-medium select-none">{item.label}</p>
									<RadioGroupItem value={item.value} id={uniqueId('radio-13-' + item.value)} />
								</div>
							</Label>
						</div>
					))}
				</RadioGroup>
			</div>
		</div>
	);
}
