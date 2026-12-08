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
import { useAuthStore } from '@core/services/auth.store';
import { ChevronDownIcon, LogOutIcon, UserPenIcon } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { SignOutDialog } from './sign-out-dialog';

export function UserMenu() {
	const currentUser = useAuthStore((s) => s.user);
	const navigate = useNavigate();
	const [signOutOpen, setSignOutOpen] = useState(false);

	return (
		<div className="flex w-full items-center justify-center">
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						className="rounded-full border py-[5px] has-[>svg]:pr-[5px] has-[>svg]:pl-[3px]"
						variant="ghost"
						size="lg">
						<Avatar className="border-border/50 size-8 border">
							<AvatarImage src={currentUser?.pictureUrl ?? undefined} alt={currentUser?.name ?? ''} />
							<AvatarFallback className="bg-primary text-primary-foreground">
								{currentUser?.name?.charAt(0)}
							</AvatarFallback>
						</Avatar>
						<ChevronDownIcon className="size-4" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent className="w-50" align="center">
					<DropdownMenuGroup>
						<DropdownMenuItem onSelect={() => void navigate('/profile')}>
							<UserPenIcon className="size-4" />
							<span>Profile</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuGroup>
						<DropdownMenuItem
							id="sign-out-button"
							variant="destructive"
							className="hover:bg-destructive/10 dark:hover:bg-destructive/40"
							onSelect={() => setSignOutOpen(true)}>
							<LogOutIcon className="size-4" />
							<span>Logout</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} />
		</div>
	);
}
