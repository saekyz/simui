import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

const emojis = ['😀', '😂', '😍', '😎', '🤔', '👍', '🎉', '😢', '🔥', '🙏', '🙌', '🚀'];

export function Popover09() {
	const [currentEmoji, setCurrentEmoji] = useState(emojis[0]);
	const [open, setOpen] = useState(false);
	function selectEmoji(emoji: string, ctx: { close: () => void }): void {
		setCurrentEmoji(emoji);
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button className="size-9 text-xl" variant="outline" size="icon" aria-label="Open emoji picker">
						{currentEmoji}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-64 gap-2 p-4 text-center text-xl" sideOffset={5}>
					<div className="text-left text-sm font-semibold">Pick an emoji</div>
					<div className="grid grid-cols-6 gap-2">
						{emojis.map((emoji, index) => (
							<Button
								key={index}
								className="size-8 text-xl"
								size="icon"
								variant="ghost"
								aria-label={emoji}
								onClick={() => selectEmoji(emoji, { close: () => setOpen(false) })}>
								{emoji}
							</Button>
						))}
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
