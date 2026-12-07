import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const ratingLabels = ['Awful', 'Poor', 'Okay', 'Good', 'Amazing'];
const emojiLabels = ['😡', '😕', '😐', '🙂', '😍'];

export function Slider14() {
	const [value, setValue] = useState([3]);
	const computedLabel = ratingLabels[value[0] - 1];
	const computedEmoji = emojiLabels[value[0] - 1];
	return (
		<div className="w-full">
			<div className="mb-4 flex items-center justify-between">
				<span className={cn(labelClass)}>Rate your experience</span>
				<span className={cn(labelClass)}>{computedLabel}</span>
			</div>
			<div className="flex items-center gap-2">
				<Slider min={1} max={5} value={value} onValueChange={setValue} />
				<span className="text-2xl">{computedEmoji}</span>
			</div>
		</div>
	);
}
