import { Label, labelClass } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { useId, useState } from 'react';

interface RadioItem {
	id: number;
	value: number;
	label: string;
}
const items: RadioItem[] = [
	{ id: 1, value: 1, label: '😠' },
	{ id: 2, value: 2, label: '😐' },
	{ id: 3, value: 3, label: '😃' },
	{ id: 4, value: 4, label: '😍' },
	{ id: 5, value: 5, label: '🤩' },
];

export function Radio17() {
	const id = useId();
	const [rating, setRating] = useState(3);
	function uniqueId(suffix: string): string {
		return `radio-17-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex flex-1 flex-col gap-2">
				<span className={cn(labelClass, 'flex-1')}>How do you feel?</span>
				<div className="flex-1">
					<RadioGroup
						className="group mt-2 flex gap-1 rounded-md"
						value={String(rating)}
						onValueChange={(event) => {
							setRating(Number(event));
						}}>
						{items.map((item, index) => (
							<Label
								key={index}
								className="hover:bg-accent/80 border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex size-9 cursor-pointer flex-col items-center justify-center rounded-full border text-center text-xl shadow-xs transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 motion-reduce:transition-none"
								htmlFor={uniqueId('radio-17-' + item.value)}>
								{item.label}{' '}
								<RadioGroupItem indicator={false}
									className="hidden space-x-0"
									value={String(item.value)}
									id={uniqueId('radio-17-' + item.value)}
								/>
							</Label>
						))}
					</RadioGroup>
				</div>
			</div>
		</div>
	);
}
