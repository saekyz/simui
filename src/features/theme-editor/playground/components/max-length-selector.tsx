import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function MaxLengthSelector() {
	const [value, setValue] = useState<number[]>([150]);
	return (
		<div className="grid gap-3">
			<div className="flex justify-between">
				<span className={cn(labelClass)}>Maximum Length</span>
				<span className="text-muted-foreground hover:border-border w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm">
					{value}
				</span>
			</div>
			<Slider className="w-full" step={1} min={0} max={4000} value={value} onValueChange={setValue} />
		</div>
	);
}
