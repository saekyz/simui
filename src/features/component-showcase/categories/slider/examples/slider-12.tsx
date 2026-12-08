import { Input } from '@/components/ui/input';
import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider12() {
	const [value, setValue] = useState([45]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with input</span>
			<div className="flex items-center justify-between gap-2">
				<Slider value={value} onValueChange={setValue} />
				<Input
					className="h-7 w-12 shrink-0 px-2 py-0"
					value={value[0]}
					onChange={(e) => {
						const event = e.target.value;
						setValue([Number(event)]);
					}}
				/>
			</div>
		</div>
	);
}
