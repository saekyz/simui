import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { CheckIcon, MinusIcon } from 'lucide-react';
import { useId, useState } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
	thumbnailPath: string;
}
const items: RadioItem[] = [
	{ id: 1, value: 'light', label: 'Light', thumbnailPath: '/assets/thumbnails/light-theme.png' },
	{ id: 2, value: 'dark', label: 'Dark', thumbnailPath: '/assets/thumbnails/dark-theme.png' },
	{ id: 3, value: 'system', label: 'System', thumbnailPath: '/assets/thumbnails/system-theme.png' },
];

export function Radio19() {
	const id = useId();
	const [theme, setTheme] = useState('light');
	function uniqueId(suffix: string): string {
		return `radio-19-${id}-${suffix}`;
	}
	return (
		<div className="w-fit">
			<div className="flex flex-col gap-4">
				<span className="text-sm">Choose a theme</span>
				<RadioGroup
					className="grid grid-cols-3 justify-between gap-2 text-sm font-medium"
					defaultValue="light"
					ngModel={theme}
					onValueChange={(event) => {
						setTheme(event);
					}}>
					{items.map((item, index) => (
						<Label
							key={item.id}
							className="group flex w-full flex-col items-start justify-start gap-2 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-50"
							htmlFor={uniqueId('radio-19-' + item.value)}>
							<img
								className={cn(
									'border-input focus-visible:ring-ring/50 ease relative cursor-pointer overflow-hidden rounded-md border shadow-xs transition-[color,box-shadow] duration-150 outline-none focus-visible:ring-[3px] motion-reduce:transition-none',
									{ 'border-ring': theme === item.value },
								)}
								width="88"
								height="70"
								src={item.thumbnailPath}
								alt={item.label}
							/>
							<RadioGroupItem className="hidden" value={item.value} id={uniqueId('radio-19-' + item.value)} />
							<div
								className="group text-foreground data-[state=unchecked]:text-muted-foreground/70 flex items-center justify-start gap-1 text-xs leading-none font-medium select-none"
								data-state={theme === item.value ? 'checked' : 'unchecked'}>
								<Label
									className="group-data-[state=unchecked]:text-muted-foreground/70 bg-background text-foreground ease relative inline-flex items-center justify-center transition-all duration-150 outline-none select-none motion-reduce:transition-none"
									htmlFor={uniqueId('radio-19-' + item.value)}>
									<CheckIcon className="size-4 shrink-0 scale-95 opacity-0 transition-all group-data-[state=checked]:scale-100 group-data-[state=checked]:opacity-100 motion-reduce:transition-none" />
									<MinusIcon className="absolute size-4 shrink-0 scale-100 opacity-100 transition-all group-data-[state=checked]:scale-95 group-data-[state=checked]:opacity-0 motion-reduce:transition-none" />
								</Label>{' '}
								{item.label}
							</div>
						</Label>
					))}
				</RadioGroup>
			</div>
		</div>
	);
}
