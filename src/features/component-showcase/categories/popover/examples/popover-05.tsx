import { Button } from '@/components/ui/button';
import { inputClass } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export function Popover05() {
	function close(ctx: { close: () => void }): void {
		ctx.close();
	}
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						Feedback
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid gap-2" sideOffset={5}>
					<div className="text-sm font-semibold">Send us feedback</div>
					<textarea className={cn(inputClass, 'min-h-20 w-full')} placeholder="Type your message here." />
					<div className="mt-1 flex justify-end">
						<Button variant="default" size="sm" onClick={() => close(ctx)}>
							Send feedback
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
