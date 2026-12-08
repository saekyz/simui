import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BookTextIcon, CircleAlertIcon, LifeBuoyIcon, MessageCircleMoreIcon } from 'lucide-react';

export function Dropdown13() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="rounded-full" variant="ghost" size="icon">
							<CircleAlertIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuLabel className="text-muted-foreground text-xs font-normal">Need help?</DropdownMenuLabel>
							<DropdownMenuItem className="cursor-pointer py-1 hover:bg-transparent hover:underline">
								<BookTextIcon className="size-4" />
								<span>Documentation</span>
							</DropdownMenuItem>
							<DropdownMenuItem className="cursor-pointer py-1 hover:bg-transparent hover:underline">
								<LifeBuoyIcon className="size-4" />
								<span>Support</span>
							</DropdownMenuItem>
							<DropdownMenuItem className="cursor-pointer py-1 hover:bg-transparent hover:underline">
								<MessageCircleMoreIcon className="size-4" />
								<span>Contact Us</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
