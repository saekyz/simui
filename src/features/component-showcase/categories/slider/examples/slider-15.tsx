import { Button } from '@/components/ui/button';
import { labelClass } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

export function Slider15() {
	const [value, setValue] = useState([50]);
	function onDecreaseCredits(): void {
		if (value[0] === 0) {
			return;
		}
		setValue((value) => [value[0] - 5]);
	}
	function onIncreaseCredits(): void {
		if (value[0] === 200) {
			return;
		}
		setValue((value) => [value[0] + 5]);
	}
	return (
		<div className="w-full">
			<div className="mb-4 flex items-center justify-between">
				<span className={cn(labelClass)}>{value} credits/month</span>
			</div>
			<div className="flex items-center gap-2">
				<Button
					className="size-8"
					size="icon"
					variant="outline"
					disabled={value[0] === 0}
					onClick={() => onDecreaseCredits()}>
					<MinusIcon className="size-4" />
				</Button>
				<Slider min={0} max={200} step={5} value={value} onValueChange={setValue} />
				<Button
					className="size-8"
					size="icon"
					variant="outline"
					disabled={value[0] === 200}
					onClick={() => onIncreaseCredits()}>
					<PlusIcon className="size-4" />
				</Button>
			</div>
		</div>
	);
}
