import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const max = 12;
const skipInterval = 2;

export function Slider07() {
	const ticks = [...Array(max + 1)].map((_, i) => i);
	const [value, setValue] = useState([4]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with ticks</span>
			<Slider value={value} onValueChange={setValue} max={max} />
			<div className="text-muted-foreground mt-3 flex w-full items-center justify-between gap-1 px-2 text-xs font-medium">
				{ticks.map((tick, index) => (
					<span key={tick} className="flex w-0 flex-col items-center justify-center gap-2">
						<span className={cn('bg-muted-foreground/70 h-1 w-px', { 'h-0.5!': tick % skipInterval !== 0 })} />
						<span className={cn({ 'opacity-0': tick % skipInterval !== 0 })}>{tick}</span>
					</span>
				))}
			</div>
		</div>
	);
}
