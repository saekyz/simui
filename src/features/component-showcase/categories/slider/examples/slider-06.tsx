import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider06() {
	const [value, setValue] = useState([45]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with reference labels</span>
			<Slider value={value} onValueChange={setValue} />
			<div className="text-muted-foreground mt-4 flex items-center justify-between gap-1 text-xs">
				<span>5 GB</span>
				<span>20 GB</span>
				<span>35 GB</span>
			</div>
		</div>
	);
}
