import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { RotateCcwIcon } from 'lucide-react';
import { useState } from 'react';

const defaultTemperature = 1;
const initialTemperature = 1.25;
const min = 0;
const max = 2;

export function Slider11() {
	const [value, setValue] = useState([initialTemperature]);
	function onReset(): void {
		setValue([defaultTemperature]);
	}
	return (
		<div className="w-full">
			<div className="mb-4 flex items-center justify-between">
				<span className={cn(labelClass)}>Temperature</span>
				<div className="flex gap-1">
					{value[0] !== defaultTemperature ? (
						<Button className="size-7" size="icon" variant="ghost" onClick={() => onReset()}>
							<RotateCcwIcon className="size-4" />
						</Button>
					) : null}
					<Input
						className="h-7 w-12 px-2 py-0"
						min={min}
						max={max}
						value={value[0]}
						onChange={(e) => {
							const event = e.target.value;
							setValue([Number(event)]);
						}}
					/>
				</div>
			</div>
			<Slider min={min} max={max} step={0.01} value={value} onValueChange={setValue} />
		</div>
	);
}
