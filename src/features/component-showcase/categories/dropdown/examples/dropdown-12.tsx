import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	ChevronDownIcon,
	LifeBuoyIcon,
	LogOutIcon,
	MessageSquareWarningIcon,
	SettingsIcon,
	ShieldCheckIcon,
	UserPenIcon,
} from 'lucide-react';

export function Dropdown12() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="rounded-full py-[5px] has-[>ng-icon]:px-[3px]" variant="ghost" size="lg">
							<Avatar className="border-border/50 size-8 border">
								<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
								<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
							</Avatar>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-50" align="center">
						<DropdownMenuGroup className="flex items-center gap-2 px-2 py-1.5">
							<div className="flex flex-1 flex-col">
								<span className="text-foreground text-sm font-medium">Mathilde Lewis</span>
								<span className="text-muted-foreground text-xs">m.lewis@simui.dev</span>
							</div>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<UserPenIcon className="size-4" />
								<span>Profile</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<SettingsIcon className="size-4" />
								<span>Settings</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<ShieldCheckIcon className="size-4" />
								<span>Permissions</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<LifeBuoyIcon className="size-4" />
								<span>Help &amp; Support</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<MessageSquareWarningIcon className="size-4" />
								<span>Report a Problem</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<LogOutIcon className="size-4" />
								<span>Logout</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
