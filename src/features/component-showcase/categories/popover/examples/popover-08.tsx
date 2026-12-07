import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

interface User {
	name: string;
	initials: string;
	avatar: string;
}
const users: User[] = [
	{ name: 'Alan Cooper', initials: 'AC', avatar: '/assets/avatars/alan-cooper.png' },
	{ name: 'Skylar Dias', initials: 'JW', avatar: '/assets/avatars/skylar-dias.png' },
	{ name: 'Alexis Sears', initials: 'AS', avatar: '/assets/avatars/alexis-sears.png' },
];

export function Popover08() {
	const [currentAccount, setCurrentAccount] = useState(users[0]);
	const [open, setOpen] = useState(false);
	function switchUser(user: User, ctx: { close: () => void }): void {
		setCurrentAccount(user);
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button className="pl-3" variant="outline" size="sm">
						<div className="flex items-center gap-2">
							<Avatar className="size-6 border">
								<AvatarImage src={currentAccount.avatar} alt={currentAccount.name} />
								<AvatarFallback>{currentAccount.initials}</AvatarFallback>
							</Avatar>
							<span className="text-sm font-medium">{currentAccount.name}</span>
						</div>
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-64 gap-2 p-0" sideOffset={5}>
					<div className="px-2 pt-2">
						<div className="px-2 pt-2 text-sm font-semibold">Switch account</div>
						<ul className="mt-2 space-y-1">
							{users.map((user, index) => (
								<li
									key={index}
									className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-md p-2 transition-colors motion-reduce:transition-none"
									onClick={() => switchUser(user, { close: () => setOpen(false) })}>
									<Avatar className="size-6 border">
										<AvatarImage src={user.avatar} alt={user.name} />
										<AvatarFallback>{user.initials}</AvatarFallback>
									</Avatar>
									<span className="text-sm">{user.name}</span>
								</li>
							))}
						</ul>
					</div>
					<hr className="border-muted" />
					<div className="grid gap-2 p-2 pt-0">
						<Button variant="outline" size="sm">
							Manage account
						</Button>
						<Button variant="ghost" size="sm">
							Sign out
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
