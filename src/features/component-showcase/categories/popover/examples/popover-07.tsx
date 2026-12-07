import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

const colors: string[] = [
	'#F87171',
	'#33BF24',
	'#60A5FA',
	'#A78BFA',
	'#F472B6',
	'#10B981',
	'#FACC15',
	'#F97316',
	'#ADDCF6',
	'#000000',
];

export function Popover07() {
	const [selectedColor, setSelectedColor] = useState('#60A5FA');
	const [open, setOpen] = useState(false);
	function selectColor(color: string, ctx: { close: () => void }): void {
		setSelectedColor(color);
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						<div className="flex items-center gap-2">
							<span className="inline-block size-4 rounded-full" style={{ background: selectedColor }} /> Pick a color
						</div>
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-fit gap-4 p-2" sideOffset={5}>
					<div className="text-sm font-semibold">Choose a color</div>
					<div className="grid w-fit grid-cols-5 gap-2">
						{colors.map((color, index) => (
							<button
								key={index}
								className="border-muted hover:ring-ring size-8 rounded-full border transition-colors hover:ring-2 focus:outline-none motion-reduce:transition-none"
								aria-label={color}
								onClick={() => selectColor(color, { close: () => setOpen(false) })}
								style={{ background: color }}
							/>
						))}
					</div>
					{selectedColor ? (
						<div className="text-muted-foreground text-center text-xs">Selected: {selectedColor}</div>
					) : null}
				</PopoverContent>
			</Popover>
		</div>
	);
}
