import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { RotateCcwIcon } from 'lucide-react';
import { useState } from 'react';

const initialObjectX = -2;
const initialObjectY = 4;
const initialObjectZ = 2;
const defaultObjectX = 0;
const defaultObjectY = 0;
const defaultObjectZ = 0;

export function Slider16() {
	const [objectX, setObjectX] = useState([initialObjectX]);
	const [objectY, setObjectY] = useState([initialObjectY]);
	const [objectZ, setObjectZ] = useState([initialObjectZ]);
	function onReset(): void {
		setObjectX([defaultObjectX]);
		setObjectY([defaultObjectY]);
		setObjectZ([defaultObjectZ]);
	}
	return (
		<div className="w-full">
			<span className={cn(labelClass, 'mb-4')}>Object position</span>
			<div className="flex flex-col gap-3">
				<div className="flex items-center justify-between gap-2">
					<span className="text-muted-foreground text-xs">X</span>
					<Slider className="[&>div>span]:rounded" min={-10} max={10} value={objectX} onValueChange={setObjectX} />
					<Input
						className="h-8 w-12 shrink-0 px-2 py-1"
						value={objectX[0]}
						onChange={(e) => {
							const event = e.target.value;
							setObjectX([Number(event)]);
						}}
					/>
				</div>
				<div className="flex items-center justify-between gap-2">
					<span className="text-muted-foreground text-xs">Y</span>
					<Slider className="[&>div>span]:rounded" min={-10} max={10} value={objectY} onValueChange={setObjectY} />
					<Input
						className="h-8 w-12 shrink-0 px-2 py-1"
						value={objectY[0]}
						onChange={(e) => {
							const event = e.target.value;
							setObjectY([Number(event)]);
						}}
					/>
				</div>
				<div className="flex items-center justify-between gap-2">
					<span className="text-muted-foreground text-xs">Z</span>
					<Slider className="[&>div>span]:rounded" min={-10} max={10} value={objectZ} onValueChange={setObjectZ} />
					<Input
						className="h-8 w-12 shrink-0 px-2 py-1"
						value={objectZ[0]}
						onChange={(e) => {
							const event = e.target.value;
							setObjectZ([Number(event)]);
						}}
					/>
				</div>
			</div>
			<Button className="mt-4 w-full" variant="outline" onClick={() => onReset()}>
				<RotateCcwIcon className="size-4 opacity-60" /> Reset
			</Button>
		</div>
	);
}
