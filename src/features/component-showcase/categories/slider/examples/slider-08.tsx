import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider08() {
	const [value, setValue] = useState([25]);
	return (
		<div className="w-full">
			<div className="mb-4 flex items-center justify-between">
				<span className={cn(labelClass)}>Slider with output</span>
				<span className={cn(labelClass)}>{value}</span>
			</div>
			<Slider value={value} onValueChange={setValue} />
		</div>
	);
}
