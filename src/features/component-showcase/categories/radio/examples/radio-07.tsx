import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { useId, useState } from 'react';

type OptionColor = 'sky' | 'amber' | 'violet' | 'rose' | 'emerald' | 'orange';

interface ColorOption {
	value: OptionColor;
	label: string;
	bgClass: string;
}
const colorOptions: ColorOption[] = [
	{
		value: 'sky',
		label: 'Sky',
		bgClass: 'bg-sky-400 data-[state=checked]:bg-sky-400 border-sky-400 data-[state=checked]:border-sky-400',
	},
	{
		value: 'amber',
		label: 'Amber',
		bgClass: 'bg-amber-400 data-[state=checked]:bg-amber-400 border-amber-400 data-[state=checked]:border-amber-400',
	},
	{
		value: 'violet',
		label: 'Violet',
		bgClass:
			'bg-violet-400 data-[state=checked]:bg-violet-400 border-violet-400 data-[state=checked]:border-violet-400',
	},
	{
		value: 'rose',
		label: 'Rose',
		bgClass: 'bg-rose-400 data-[state=checked]:bg-rose-400 border-rose-400 data-[state=checked]:border-rose-400',
	},
	{
		value: 'emerald',
		label: 'Emerald',
		bgClass:
			'bg-emerald-400 data-[state=checked]:bg-emerald-400 border-emerald-400 data-[state=checked]:border-emerald-400',
	},
	{
		value: 'orange',
		label: 'Orange',
		bgClass:
			'bg-orange-400 data-[state=checked]:bg-orange-400 border-orange-400 data-[state=checked]:border-orange-400',
	},
];

export function Radio07() {
	const id = useId();
	const [color, setColor] = useState(colorOptions[0]!);
	function uniqueId(suffix: string): string {
		return `radio-07-${id}-${suffix}`;
	}
	function tagColor(color: string) {
		return cn(
			'ring-offset-background group-focus-visible:ring-ring aspect-square rounded-full border group-focus-visible:ring-2 group-focus-visible:ring-offset-2',
			color,
		);
	}
	return (
		<div>
			<div className="flex flex-1 flex-col gap-2">
				<Label className="flex-1" htmlFor={uniqueId('radio-07-1')}>
					Choose a color
				</Label>
				<div className="flex-1">
					<RadioGroup
						className="mt-2 flex gap-2 rounded-md"
						id={uniqueId('radio-07-1')}
						value={color.value}
						onValueChange={(event) => {
							setColor(colorOptions.find((option) => option.value === event) ?? colorOptions[0]!);
						}}>
						{colorOptions.map((item, index) => (
							<Label key={index} htmlFor={uniqueId(item.value + 'radio-07')}>
								<RadioGroupItem className="gap-x-0" id={uniqueId(item.value + 'radio-07')} value={item.value}>
									<div className="relative inline-flex size-6 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
										<div className="bg-primary-foreground absolute inset-0 scale-0 rounded-full transition-transform duration-100 ease-out group-data-[state=checked]:scale-[30%] motion-reduce:transition-none" />
										<div className={cn(tagColor(item.bgClass))} />
									</div>
								</RadioGroupItem>
							</Label>
						))}
					</RadioGroup>
				</div>
			</div>
		</div>
	);
}
