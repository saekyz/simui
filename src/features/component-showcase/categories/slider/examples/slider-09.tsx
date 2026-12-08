import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider09() {
	const [value, setValue] = useState([45]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with labels</span>
			<div className="text-muted-foreground mb-3 flex items-center justify-between gap-1 text-xs">
				<span>Low</span>
				<span>High</span>
			</div>
			<Slider value={value} onValueChange={setValue} />
		</div>
	);
}
