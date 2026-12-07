import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { BotIcon, ChevronDownIcon } from 'lucide-react';

export function ButtonGroupPopover() {
	return (
		<div>
			<Popover>
				<ButtonGroup>
					<Button variant="outline" size="sm">
						<BotIcon className="size-4" /> Copilot
					</Button>
					<PopoverTrigger asChild>
						<Button id="edit-profile" variant="outline" variant="outline" size="icon-sm">
							<ChevronDownIcon className="size-4" />
						</Button>
					</PopoverTrigger>
					<PopoverContent className="rounded-xl p-0 text-sm" sideOffset={5} align="end">
						<div className="border-input border-b px-4 py-3">
							<div className="text-sm font-medium">Agent Tasks</div>
						</div>
						<div className="p-4 text-sm">
							<Textarea className="mb-4 min-h-16 resize-none" placeholder="Describe your task in natural language." />
							<p className="mb-2 font-medium">Start a new task with Copilot</p>
							<p className="text-muted-foreground">
								Describe your task in natural language. Copilot will work in the background and open a pull request for
								your review.
							</p>
						</div>
					</PopoverContent>
				</ButtonGroup>
			</Popover>
		</div>
	);
}
