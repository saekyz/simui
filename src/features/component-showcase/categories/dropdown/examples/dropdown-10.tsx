import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CircleUserIcon } from 'lucide-react';

export function Dropdown10() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" size="icon">
							<CircleUserIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<div className="text-muted-foreground flex flex-col px-2 py-1.5 text-xs font-medium data-inset:pl-8">
								<span>Signed in as</span>
								<span className="text-foreground font-normal">tdphuong@simui.dev</span>
							</div>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Profile</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Settings</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Permissions</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Logout</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
