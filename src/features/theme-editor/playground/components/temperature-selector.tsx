import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function TemperatureSelector() {
	const [value, setValue] = useState<number[]>([0.64]);
	return (
		<div className="grid gap-3">
			<div className="flex justify-between">
				<span className={cn(labelClass)}>Temperature</span>
				<span className="text-muted-foreground hover:border-border w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm">
					{value[0]}
				</span>
			</div>
			<Slider className="w-full" step={0.01} min={0} max={1} value={value} onValueChange={setValue} />
		</div>
	);
}
