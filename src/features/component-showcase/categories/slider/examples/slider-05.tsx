import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider05() {
	const [value, setValue] = useState([25]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with tiny thumb</span>
			<Slider
				className="[&>div>span]:border-background [&>div>span]:bg-primary [&>div>span]:h-6 [&>div>span]:w-2.5 [&>div>span]:border-[3px] [&>div>span]:shadow-none [&>div>span]:ring-offset-0"
				value={value}
				onValueChange={setValue}
			/>
		</div>
	);
}
