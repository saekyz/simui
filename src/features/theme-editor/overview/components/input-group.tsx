import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
	InputGroupText,
	InputGroupTextarea,
} from '@/components/ui/input-group';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ArrowUpIcon, CheckIcon, InfoIcon, PlusIcon, SearchIcon } from 'lucide-react';

export function InputGroupDemo() {
	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col gap-6">
				<InputGroup>
					<InputGroupInput placeholder="Search..." />
					<InputGroupAddon>
						<SearchIcon className="size-4" />
					</InputGroupAddon>
					<InputGroupAddon align="inline-end">12 results</InputGroupAddon>
				</InputGroup>
				<InputGroup>
					<InputGroupInput className="!pl-1" placeholder="example.com" />
					<InputGroupAddon>
						<InputGroupText>https://</InputGroupText>
					</InputGroupAddon>
					<InputGroupAddon align="inline-end">
						<Tooltip>
							<TooltipTrigger asChild>
								<InputGroupButton className="rounded-full" size="icon-xs">
									<InfoIcon className="size-4" />
								</InputGroupButton>
							</TooltipTrigger>
							<TooltipContent>This is content in a tooltip.</TooltipContent>
						</Tooltip>
					</InputGroupAddon>
				</InputGroup>
				<InputGroup>
					<InputGroupTextarea placeholder="Ask, Search or Chat..." />
					<InputGroupAddon align="block-end">
						<InputGroupButton className="rounded-full" variant="outline" size="icon-xs">
							<PlusIcon className="size-4" />
						</InputGroupButton>
						<InputGroupText className="ml-auto">52% used</InputGroupText>
						<Separator className="!h-4" orientation="vertical" />
						<InputGroupButton className="rounded-full" variant="default" size="icon-xs">
							<ArrowUpIcon className="size-4" />
							<span className="sr-only">Send</span>
						</InputGroupButton>
					</InputGroupAddon>
				</InputGroup>
				<InputGroup>
					<InputGroupInput placeholder="@spartan" />
					<InputGroupAddon align="inline-end">
						<div className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full">
							<CheckIcon className="size-3" />
						</div>
					</InputGroupAddon>
				</InputGroup>
			</div>
		</div>
	);
}
