import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Slider04() {
	const [value, setValue] = useState([25]);
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Slider with solid thumb</span>
			<Slider className="[&>span]:bg-primary [&>div>div]:opacity-70" value={value} onValueChange={setValue} />
		</div>
	);
}
