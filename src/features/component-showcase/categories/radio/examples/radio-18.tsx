import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId, useState } from 'react';

interface RadioItem {
	id: number;
	value: number;
	label: string;
}
const items: RadioItem[] = [
	{ id: 1, value: 1, label: '1' },
	{ id: 2, value: 2, label: '2' },
	{ id: 3, value: 3, label: '3' },
	{ id: 4, value: 4, label: '4' },
	{ id: 5, value: 5, label: '5' },
];

export function Radio18() {
	const id = useId();
	const [rating, setRating] = useState(3);
	function uniqueId(suffix: string): string {
		return `radio-18-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex flex-col gap-2">
				<Label className="flex-1" htmlFor={uniqueId('radio18')}>
					How likely are you to recommend us?
				</Label>
				<RadioGroup
					className="mt-2 flex w-full gap-0 -space-x-px"
					id={uniqueId('radio18')}
					value={String(rating)}
					onValueChange={(event) => {
						setRating(Number(event));
					}}>
					{items.map((item, index) => (
						<Label
							key={index}
							className="hover:bg-accent/80 border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex h-9 flex-1 cursor-pointer flex-col items-center justify-center border text-center text-sm shadow-xs transition-[color,box-shadow] duration-150 outline-none first:rounded-l-md last:rounded-r-md has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 motion-reduce:transition-none"
							htmlFor={uniqueId('radio-18-' + item.value)}>
							{item.label}{' '}
							<RadioGroupItem indicator={false}
								className="hidden space-x-0"
								value={String(item.value)}
								id={uniqueId('radio-18-' + item.value)}
							/>
						</Label>
					))}
				</RadioGroup>
				<div className="flex flex-row items-center justify-between text-xs font-medium">
					<span>
						<span className="text-base">😡</span> Not likely
					</span>
					<span>
						Very likely <span className="text-base">😃</span>
					</span>
				</div>
			</div>
		</div>
	);
}
