import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';

export function Button30() {
	// TODO inject: protected readonly clipboard = inject(Clipboard);
	const [copied, setCopied] = useState<boolean>(false);
	function onSelect(): void {
		setCopied(true);
		clipboard.copy('I love Angular!');
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	return (
		<div>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button size="icon" variant="outline" disabled={copied} onClick={() => onSelect()}>
						<CopyIcon
							className={cn('transition-all motion-reduce:transition-none', {
								'scale-95 opacity-0': copied,
								'scale-100 opacity-100': !copied,
							})}
						/>
						<CheckIcon
							className={cn('absolute text-emerald-500 transition-all motion-reduce:transition-none', {
								'scale-95 opacity-0': !copied,
								'scale-100 opacity-100': copied,
							})}
						/>
					</Button>
				</TooltipTrigger>
				<TooltipContent>
					<span className="flex items-center">Copy to clipboard</span>
				</TooltipContent>
			</Tooltip>
		</div>
	);
}
