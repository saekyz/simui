import { Label, labelClass } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { RiStarFill } from '@remixicon/react';
import { useId, useState } from 'react';

interface RadioItem {
	id: number;
	value: number;
}
const items: RadioItem[] = [
	{ id: 1, value: 1 },
	{ id: 2, value: 2 },
	{ id: 3, value: 3 },
	{ id: 4, value: 4 },
	{ id: 5, value: 5 },
];

export function Radio16() {
	const id = useId();
	const [rating, setRating] = useState(3);
	const [hoverRating, setHoverRating] = useState<number | null>(null);
	function uniqueId(suffix: string): string {
		return `radio-16-${id}-${suffix}`;
	}
	function computedStarClass(value: number) {
		const colorStyle = (hoverRating || rating) >= value ? 'text-amber-500' : 'text-input';
		return cn(colorStyle);
	}
	return (
		<div>
			<div className="flex flex-1 flex-col gap-2">
				<span className={cn(labelClass, 'flex-1')}>Rate your experience</span>
				<div className="flex-1">
					<RadioGroup
						className="group mt-2 flex gap-0 rounded-md"
						value={String(rating)}
						onValueChange={(event) => {
							setRating(Number(event));
						}}>
						{items.map((item, index) => (
							<Label
								key={index}
								className="group has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative cursor-pointer rounded p-1 transition-all outline-none hover:scale-110 has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 motion-reduce:transition-none"
								htmlFor={uniqueId('radio-16-' + item.value)}
								onMouseEnter={() => setHoverRating(item.value)}
								onMouseLeave={() => setHoverRating(null)}>
								<span className={cn(computedStarClass(item.value))}>
									<RiStarFill className="size-6" />
								</span>
								<RadioGroupItem indicator={false}
									className="space-x-0"
									value={String(item.value)}
									id={uniqueId('radio-16-' + item.value)}
								/>
							</Label>
						))}
					</RadioGroup>
				</div>
			</div>
		</div>
	);
}
