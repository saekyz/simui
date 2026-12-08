import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { PlusIcon } from 'lucide-react';

export function Button22() {
	return (
		<div>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button variant="outline" size="icon">
						<PlusIcon />
					</Button>
				</TooltipTrigger>
				<TooltipContent>
					<span className="flex items-center">Tooltip</span>
				</TooltipContent>
			</Tooltip>
		</div>
	);
}
