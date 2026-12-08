import { Button } from '@/components/ui/button';
import { inputClass } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Popover05() {
	const [open, setOpen] = useState(false);
	function close(ctx: { close: () => void }): void {
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						Feedback
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid gap-2" sideOffset={5}>
					<div className="text-sm font-semibold">Send us feedback</div>
					<textarea className={cn(inputClass, 'min-h-20 w-full')} placeholder="Type your message here." />
					<div className="mt-1 flex justify-end">
						<Button variant="default" size="sm" onClick={() => close({ close: () => setOpen(false) })}>
							Send feedback
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
