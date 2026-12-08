import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider02() {
	const [value, setValue] = useState([25]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Disabled slider</span>
			<Slider disabled value={value} onValueChange={setValue} />
		</div>
	);
}
