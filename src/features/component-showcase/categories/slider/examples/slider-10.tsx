import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Volume2Icon, VolumeXIcon } from 'lucide-react';
import { useState } from 'react';

export function Slider10() {
	const [value, setValue] = useState([45]);
	return (
		<div className="w-full">
			<div className="mb-4 flex items-center justify-between">
				<span className={cn(labelClass)}>Volume</span>
				<span className={cn(labelClass)}>{value}</span>
			</div>
			<div className="flex items-center gap-3">
				<VolumeXIcon className="size-4 shrink-0 opacity-60" />
				<Slider value={value} onValueChange={setValue} />
				<Volume2Icon className="size-4 shrink-0 opacity-60" />
			</div>
		</div>
	);
}
