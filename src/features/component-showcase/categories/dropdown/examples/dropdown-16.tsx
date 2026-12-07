import { SlackIcon } from '@/components/icons/brand-icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	BoxIcon,
	ChevronDownIcon,
	Layers2Icon,
	LogOutIcon,
	MessageCircleQuestionIcon,
	SettingsIcon,
	UserIcon,
	UserPlusIcon,
	UsersIcon,
	WarehouseIcon,
	ZapIcon,
} from 'lucide-react';

export function Dropdown16() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="outline">
							<span>Account</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-55" align="center">
						<DropdownMenuGroup className="flex items-center gap-2 px-2 py-1.5">
							<Avatar className="border-border/50 size-8 border">
								<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
								<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
							</Avatar>
							<div className="flex flex-1 flex-col">
								<span className="text-foreground text-sm font-medium">Mathilde Lewis</span>
								<span className="text-muted-foreground text-xs">m.lewis@simui.dev</span>
							</div>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<UserIcon className="size-4" />
								<span>View profile</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘K+P
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<SettingsIcon className="size-4" />
								<span>Settings</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘S
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<ZapIcon className="size-4" />
								<span>Keyboard shortcuts</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									?
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<WarehouseIcon className="size-4" />
								<span>Company profile</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘K+C
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<UsersIcon className="size-4" />
								<span>Team</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘K+T
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<UserPlusIcon className="size-4" />
								<span>Invite colleagues</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘I
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<Layers2Icon className="size-4" />
								<span>Changelog</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<SlackIcon className="size-4" />
								<span>Slack Community</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<MessageCircleQuestionIcon className="size-4" />
								<span>Support</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<BoxIcon className="size-4" />
								<span>API</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<LogOutIcon className="size-4" />
								<span>Logout</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌥⇧Q
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
