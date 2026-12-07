import { Toggle } from '@/components/ui/toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { BookmarkIcon } from 'lucide-react';
import { useState } from 'react';

export function Button24() {
	const [state, setState] = useState<'on' | 'off'>('off');
	const tooltipLabel = state === 'on' ? 'Remove bookmark' : 'Add bookmark';
	function onSelect(): void {
		setState(state === 'on' ? 'off' : 'on');
	}
	return (
		<div>
			<Tooltip>
				<TooltipTrigger asChild>
					<Toggle
						className="size-8.5 px-2 hover:bg-sky-200 hover:text-sky-600 data-[state=on]:bg-sky-200 data-[state=on]:text-sky-600"
						onClick={() => onSelect()}>
						<BookmarkIcon />
					</Toggle>
				</TooltipTrigger>
				<TooltipContent>{tooltipLabel}</TooltipContent>
			</Tooltip>
		</div>
	);
}
