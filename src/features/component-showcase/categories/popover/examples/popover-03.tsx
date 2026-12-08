import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { BellIcon } from 'lucide-react';
import { useState } from 'react';

interface NotificationItem {
	user: string;
	action: string;
	subject: string;
	time: string;
	unread: boolean;
	avatar: string;
	initials: string;
}

export function Popover03() {
	const [notifications, setNotifications] = useState<NotificationItem[]>([
		{
			user: 'Alan Cooper',
			action: 'requested review on',
			subject: 'PR #42: Feature implementation',
			time: '15 minutes ago',
			unread: true,
			avatar: '/assets/avatars/alan-cooper.png',
			initials: 'AC',
		},
		{
			user: 'Alexis Sears',
			action: 'shared',
			subject: 'New component library',
			time: '45 minutes ago',
			unread: true,
			avatar: '/assets/avatars/alexis-sears.png',
			initials: 'AS',
		},
		{
			user: 'Jessica Lambert',
			action: 'assigned you to',
			subject: 'API integration task',
			time: '4 hours ago',
			unread: false,
			avatar: '/assets/avatars/jessica-lambert.png',
			initials: 'JL',
		},
		{
			user: 'Skylar Dias',
			action: 'replied to your comment in',
			subject: 'Authentication flow',
			time: '12 hours ago',
			unread: false,
			avatar: '/assets/avatars/skylar-dias.png',
			initials: 'SD',
		},
	]);
	const unreadCount = notifications.filter((notification) => notification.unread).length;
	function markAsRead(index: number): void {
		setNotifications((notifications) =>
			notifications.map((notification, i) =>
				i === index && notification.unread ? { ...notification, unread: false } : notification,
			),
		);
	}
	function markAllAsRead(): void {
		setNotifications((notifications) =>
			notifications.map((notification) => ({
				...notification,
				unread: false,
			})),
		);
	}
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button className="relative size-9" variant="outline" size="icon">
						<BellIcon className="size-4" />
						{unreadCount > 0 ? (
							<Badge className="absolute -top-2 left-full flex min-w-5 -translate-x-1/2 items-center justify-center px-1 py-[1px]">
								{unreadCount}
							</Badge>
						) : null}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-80 gap-1 p-1" sideOffset={5}>
					<div className="flex items-center justify-between px-3 py-2">
						<span className="text-sm font-semibold">Notifications</span>
						{unreadCount > 0 ? (
							<button className="text-xs hover:underline focus:outline-none" onClick={() => markAllAsRead()}>
								Mark all as read
							</button>
						) : null}
					</div>
					<hr className="border-muted -mx-1" />
					<ul className="max-h-96 overflow-y-auto">
						{notifications.map((notification, index) => (
							<li
								key={index}
								className="hover:bg-muted flex items-start justify-between gap-2 rounded-md px-3 py-2 transition-colors select-none motion-reduce:transition-none"
								onClick={() => markAsRead(index)}>
								<Avatar className="border-border/50 size-10 border">
									<AvatarImage src={notification.avatar} alt={notification.user} />
									<AvatarFallback>{notification.initials}</AvatarFallback>
								</Avatar>
								<div className="flex flex-1 justify-between">
									<div>
										<div className="text-sm">
											<span className="font-medium">{notification.user}</span> {notification.action}{' '}
											<span className="font-medium">{notification.subject}.</span>
										</div>
										<div className="text-muted-foreground text-xs">{notification.time}</div>
									</div>
									<div className="self-center">
										{notification.unread ? <div className="bg-primary size-1.5 rounded-full" /> : null}
									</div>
								</div>
							</li>
						))}
					</ul>
				</PopoverContent>
			</Popover>
		</div>
	);
}
