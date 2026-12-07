import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Kbd } from '@/components/ui/kbd';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from '@/components/ui/sidebar';
import {
	BookOpenIcon,
	CalendarDaysIcon,
	ChartColumnBigIcon,
	ChevronsUpDownIcon,
	ExternalLinkIcon,
	FileTextIcon,
	FolderKanbanIcon,
	HouseIcon,
	InboxIcon,
	LogOutIcon,
	MessageSquareIcon,
	PinIcon,
	PinOffIcon,
	PlusIcon,
	SettingsIcon,
	SparklesIcon,
	StarIcon,
	UserIcon,
	UsersIcon,
} from 'lucide-react';
import { useState } from 'react';

const PRIMARY_NAVIGATION = [
	{ id: 'home', label: 'Home', icon: HouseIcon, unread: null },
	{ id: 'inbox', label: 'Inbox', icon: InboxIcon, unread: 12 },
	{ id: 'projects', label: 'Projects', icon: FolderKanbanIcon, unread: null },
] as const;

const SHORTCUTS = [
	{ id: 'calendar', label: 'Calendar', icon: CalendarDaysIcon, description: 'Events and deadlines' },
	{ id: 'reports', label: 'Reports', icon: ChartColumnBigIcon, description: 'Saved team insights' },
	{ id: 'documents', label: 'Documents', icon: FileTextIcon, description: 'Shared workspace files' },
	{ id: 'team', label: 'Team directory', icon: UsersIcon, description: 'People and availability' },
	{ id: 'feedback', label: 'Feedback', icon: MessageSquareIcon, description: 'Product conversations' },
] as const;

const RECENT_ITEMS = [
	{ id: 'website-refresh', label: 'Website refresh', icon: SparklesIcon, timestamp: '8m ago' },
	{ id: 'research-notes', label: 'Research notes', icon: FileTextIcon, timestamp: '1h ago' },
	{ id: 'launch-plan', label: 'Launch plan', icon: FolderKanbanIcon, timestamp: 'Yesterday' },
] as const;

const ACCOUNTS = [
	{
		name: 'Mathilde Lewis',
		initials: 'ML',
		email: 'mathilde.lewis@simui.com',
		avatar: 'assets/avatars/mathilde-lewis.png',
	},
	{
		name: 'Olivia Rhye',
		initials: 'OR',
		email: 'olivia.rhye@simui.com',
		avatar: 'assets/avatars/olivia-rhye.jpg',
	},
] as const;

type ShortcutId = (typeof SHORTCUTS)[number]['id'];

type DestinationId = (typeof PRIMARY_NAVIGATION)[number]['id'] | ShortcutId | (typeof RECENT_ITEMS)[number]['id'];
const primaryNavigation = PRIMARY_NAVIGATION;
const recentItems = RECENT_ITEMS;
const accounts = ACCOUNTS;

export function Sidebar06({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [activeDestination, setActiveDestination] = useState<DestinationId>('home');
	const [isCustomizing, setIsCustomizing] = useState(false);
	const [pinnedIds, setPinnedIds] = useState<ReadonlySet<ShortcutId>>(new Set<ShortcutId>(['calendar', 'reports']));
	const [selectedAccountEmail, setSelectedAccountEmail] = useState<string>(ACCOUNTS[0].email);
	const favorites = SHORTCUTS.filter((shortcut) => pinnedIds.has(shortcut.id));
	const suggested = SHORTCUTS.filter((shortcut) => !pinnedIds.has(shortcut.id));
	const selectedAccount = ACCOUNTS.find((account) => account.email === selectedAccountEmail) ?? ACCOUNTS[0];
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	function pin(id: ShortcutId): void {
		if (pinnedIds.has(id)) return;
		setPinnedIds((ids) => new Set([...ids, id]));
	}
	function unpin(id: ShortcutId): void {
		if (!pinnedIds.has(id)) return;
		setPinnedIds((ids) => {
			const next = new Set(ids);
			next.delete(id);
			return next;
		});
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar collapsible="icon">
					<SidebarHeader>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton size="lg" type="button" tooltip="Smart Favorites" aria-label="Smart Favorites">
									<span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md">
										<StarIcon />
									</span>
									{isOpen ? (
										<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
											<span className="truncate font-medium">Smart Favorites</span>
											<span className="text-muted-foreground truncate text-xs">Your workspace, your way</span>
										</span>
									) : null}
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton
									type="button"
									tooltip="Customize shortcuts"
									aria-label={isCustomizing ? 'Finish customizing shortcuts' : 'Customize shortcuts'}
									isActive={isCustomizing}
									onClick={() => setIsCustomizing(/* TODO expr ArrowFunction */)}>
									<SettingsIcon />
									{isOpen ? <span>{isCustomizing ? 'Done customizing' : 'Customize shortcuts'}</span> : null}
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Navigation</SidebarGroupLabel>
							<SidebarMenu>
								{primaryNavigation.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											type="button"
											tooltip={item.label}
											aria-label={item.label + (item.unread ? ', ' + item.unread + ' unread' : '')}
											isActive={activeDestination === item.id}
											onClick={() => setActiveDestination(item.id)}>
											<item.icon />
											<span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
											{item.unread ? (
												<SidebarMenuBadge className="rounded-full bg-red-600 text-white group-data-[collapsible=icon]:hidden">
													{item.unread}
												</SidebarMenuBadge>
											) : null}
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroup>
						<SidebarGroup>
							<SidebarGroupLabel>Favorites</SidebarGroupLabel>
							{favorites.length ? (
								<SidebarMenu>
									{favorites.map((shortcut, index) => (
										<SidebarMenuItem key={shortcut.id}>
											<SidebarMenuButton
												type="button"
												tooltip={shortcut.label}
												aria-label={shortcut.label}
												isActive={activeDestination === shortcut.id}
												onClick={() => setActiveDestination(shortcut.id)}>
												<shortcut.icon />
												<span className="min-w-0 flex-1 truncate text-left group-data-[collapsible=icon]:hidden">
													{shortcut.label}
												</span>
											</SidebarMenuButton>
											{isCustomizing ? (
												<SidebarMenuAction
													className="transition-opacity duration-150 ease-out group-data-[collapsible=icon]:hidden motion-reduce:transition-none"
													type="button"
													aria-label={'Remove ' + shortcut.label + ' from Favorites'}
													onClick={() => unpin(shortcut.id)}>
													<PinOffIcon />
												</SidebarMenuAction>
											) : null}
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							) : isOpen ? (
								<Empty className="min-h-auto gap-3 rounded-lg border border-dashed p-4" role="status">
									<EmptyHeader className="gap-1">
										<EmptyMedia variant="icon">
											<StarIcon />
										</EmptyMedia>
										<EmptyTitle>No favorites yet</EmptyTitle>
										<EmptyDescription>Pin shortcuts you use most.</EmptyDescription>
									</EmptyHeader>
									<Button type="button" size="xs" variant="outline" onClick={() => setIsCustomizing(true)}>
										<PlusIcon /> Add favorites
									</Button>
								</Empty>
							) : null}
						</SidebarGroup>
						<SidebarGroup className="group-data-[collapsible=icon]:hidden">
							<SidebarGroupLabel>Recent</SidebarGroupLabel>
							<SidebarMenu>
								{recentItems.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											type="button"
											aria-label={item.label + ', ' + item.timestamp}
											onClick={() => setActiveDestination(item.id)}>
											<item.icon />
											<span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
											<span className="text-muted-foreground text-xs">{item.timestamp}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroup>
						<SidebarGroup className="group-data-[collapsible=icon]:hidden">
							<SidebarGroupLabel>Suggested</SidebarGroupLabel>
							{suggested.length ? (
								<SidebarMenu>
									{suggested.map((shortcut, index) => (
										<SidebarMenuItem key={shortcut.id}>
											<SidebarMenuButton
												className="h-fit px-2 py-1.5"
												type="button"
												aria-label={shortcut.label}
												onClick={() => setActiveDestination(shortcut.id)}>
												<shortcut.icon className="mb-auto" />
												<span className="grid min-w-0 flex-1 text-left leading-tight">
													<span className="truncate">{shortcut.label}</span>
													<span className="text-muted-foreground truncate text-xs">{shortcut.description}</span>
												</span>
											</SidebarMenuButton>
											{isCustomizing ? (
												<SidebarMenuAction
													className="transition-opacity duration-150 ease-out motion-reduce:transition-none"
													type="button"
													aria-label={'Pin ' + shortcut.label + ' to Favorites'}
													onClick={() => pin(shortcut.id)}>
													<PinIcon />
												</SidebarMenuAction>
											) : null}
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							) : (
								<p className="text-muted-foreground px-2 text-xs" role="status">
									All shortcuts are in Favorites.
								</p>
							)}
						</SidebarGroup>
					</SidebarContent>
					<SidebarFooter>
						<SidebarMenu>
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											className="h-14 rounded-xl border p-2 group-data-[collapsible=icon]:rounded-none! group-data-[collapsible=icon]:border-0!"
											size="lg"
											type="button"
											aria-label={'Open account menu for ' + selectedAccount.name}>
											<div className="relative shrink-0">
												<Avatar>
													<AvatarImage src={selectedAccount.avatar} alt={selectedAccount.name} />
													<AvatarFallback>{selectedAccount.initials}</AvatarFallback>
												</Avatar>
												<span
													className="border-background absolute right-0 bottom-0 size-3 rounded-full border-2 bg-emerald-500"
													aria-hidden="true"
												/>
											</div>
											{isOpen ? (
												<>
													<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
														<span className="truncate font-medium">{selectedAccount.name}</span>
														<span className="text-muted-foreground truncate text-xs">{selectedAccount.email}</span>
													</span>
													<ChevronsUpDownIcon className="ml-auto" />
												</>
											) : null}
										</SidebarMenuButton>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="bg-muted min-w-60 rounded-lg p-0" align="end" side={menuSide}>
										<DropdownMenuGroup className="bg-background border-b p-2">
											<DropdownMenuItem>
												<UserIcon /> View profile <Kbd className="ml-auto border">⌘K→P</Kbd>
											</DropdownMenuItem>
											<DropdownMenuItem>
												<SettingsIcon /> Account settings <Kbd className="ml-auto border">⌘S</Kbd>
											</DropdownMenuItem>
											<DropdownMenuItem>
												<BookOpenIcon /> Documentation <Kbd className="ml-auto border">⌘K→D</Kbd>
											</DropdownMenuItem>
										</DropdownMenuGroup>
										<DropdownMenuGroup>
											<DropdownMenuLabel className="bg-background px-3">Switch account</DropdownMenuLabel>
											<RadioGroup
												className="bg-background -mx-px -mb-px flex flex-col gap-0 rounded-b-xl border border-t-0 p-2 pt-0 text-sm font-medium"
												value={selectedAccountEmail}
												onValueChange={setSelectedAccountEmail}>
												{accounts.map((account, index) => (
													<Label
														key={account.email}
														className="hover:bg-muted/70 flex items-start gap-2 rounded-lg p-2"
														htmlFor={'sidebar-06-' + account.email}
														onClick={(event) => event.stopPropagation()}>
														<div className="flex flex-1 gap-2">
															<div className="relative">
																<Avatar className="size-10 rounded-full">
																	<AvatarImage alt={account.name} src={account.avatar} />
																	<AvatarFallback className="bg-primary text-primary-foreground">
																		{account.initials}
																	</AvatarFallback>
																</Avatar>
																<div
																	className="border-background absolute top-7.5 right-0 size-3 rounded-full border-2 bg-emerald-500"
																	aria-hidden="true"
																/>
															</div>
															<div className="grid flex-1 text-left text-sm leading-tight">
																<span className="truncate font-medium">{account.name}</span>
																<span className="text-muted-foreground truncate text-xs">{account.email}</span>
															</div>
														</div>
														<RadioGroupItem
															className="gap-x-0"
															id={'sidebar-06-' + account.email}
															value={account.email}>
															<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
																<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
																<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
															</div>
														</RadioGroupItem>
													</Label>
												))}
												<Button className="mt-2" type="button" variant="outline" size="sm">
													<PlusIcon className="text-muted-foreground" /> Add account
												</Button>
											</RadioGroup>
										</DropdownMenuGroup>
										<DropdownMenuGroup className="p-2">
											<DropdownMenuItem
												className="hover:bg-destructive/10 dark:hover:bg-destructive/40"
												variant="destructive">
												<LogOutIcon /> Log out <Kbd className="ml-auto border bg-transparent">⌥⇧Q</Kbd>
											</DropdownMenuItem>
										</DropdownMenuGroup>
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarFooter>
				</Sidebar>
				<SidebarInset>
					<header className="flex h-12 items-center justify-between px-4">
						<SidebarTrigger type="button">
							<span className="sr-only">Toggle sidebar</span>
						</SidebarTrigger>
						{showFullscreenButton ? (
							<Button className="gap-2" variant="outline" size="sm" asChild>
								<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-06']}>
									View fullscreen <ExternalLinkIcon />
								</a>
							</Button>
						) : null}
					</header>
					<div className="flex flex-1 flex-col gap-4 p-4 pt-0">
						<div className="grid h-20 grid-cols-3 gap-4">
							<div className="bg-muted/50 size-full rounded-xl" />
							<div className="bg-muted/50 size-full rounded-xl" />
							<div className="bg-muted/50 size-full rounded-xl" />
						</div>
						<div className="bg-muted/50 min-h-screen flex-1 rounded-xl md:min-h-min" />
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
