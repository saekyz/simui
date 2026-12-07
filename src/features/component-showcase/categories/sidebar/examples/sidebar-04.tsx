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
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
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
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import {
	BellIcon,
	BookOpenIcon,
	CalendarDaysIcon,
	CheckSquare2Icon,
	ChevronsUpDownIcon,
	ExternalLinkIcon,
	FileTextIcon,
	FolderKanbanIcon,
	HouseIcon,
	ListTodoIcon,
	LogOutIcon,
	MessageSquareIcon,
	PlusIcon,
	SearchIcon,
	SettingsIcon,
	SparklesIcon,
	UserIcon,
	UsersIcon,
} from 'lucide-react';
import { useState } from 'react';

const WORKSPACES = [
	{ id: 'simui', name: 'SimUI Inc', initials: 'SI', plan: 'Enterprise' },
	{ id: 'northstar', name: 'Northstar Labs', initials: 'NL', plan: 'Pro' },
	{ id: 'kinetic', name: 'Kinetic Studio', initials: 'KS', plan: 'Starter' },
] as const;

const FAVORITES = [
	{ id: 'home', label: 'Home', icon: HouseIcon, badge: null },
	{ id: 'inbox', label: 'Inbox', icon: MessageSquareIcon, badge: 8 },
	{ id: 'tasks', label: 'My tasks', icon: CheckSquare2Icon, badge: null },
] as const;

const WORKSPACE_ITEMS = [
	{ id: 'projects', label: 'Projects', icon: FolderKanbanIcon, badge: null },
	{ id: 'team', label: 'Team', icon: UsersIcon, badge: null },
	{ id: 'calendar', label: 'Calendar', icon: CalendarDaysIcon, badge: null },
	{ id: 'updates', label: 'Updates', icon: BellIcon, badge: 3 },
] as const;

const RECENT_ITEMS = [
	{
		id: 'design-system',
		label: 'Design system',
		icon: SparklesIcon,
		status: 'On track',
		dotClass: 'bg-emerald-500',
	},
	{ id: 'mobile-app', label: 'Mobile app', icon: ListTodoIcon, status: 'At risk', dotClass: 'bg-amber-500' },
	{ id: 'research', label: 'Research library', icon: FileTextIcon, status: 'Paused', dotClass: 'bg-red-500' },
] as const;

const TEAMMATES = [
	{ name: 'Mathilde Lewis', initials: 'ML', avatar: 'assets/avatars/mathilde-lewis.png' },
	{ name: 'Olivia Rhye', initials: 'OR', avatar: 'assets/avatars/olivia-rhye.jpg' },
	{ name: 'Phoenix Baker', initials: 'PB', avatar: 'assets/avatars/phoenix-baker.jpg' },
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

type DestinationId =
	(typeof FAVORITES)[number]['id'] | (typeof WORKSPACE_ITEMS)[number]['id'] | (typeof RECENT_ITEMS)[number]['id'];
const workspaces = WORKSPACES;
const teammates = TEAMMATES;
const accounts = ACCOUNTS;

export function Sidebar04({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<(typeof WORKSPACES)[number]['id']>(WORKSPACES[0].id);
	const [searchQuery, setSearchQuery] = useState('');
	const [activeDestination, setActiveDestination] = useState<DestinationId>('home');
	const [selectedAccountEmail, setSelectedAccountEmail] = useState<string>(ACCOUNTS[0].email);
	const selectedWorkspace = WORKSPACES.find((workspace) => workspace.id === selectedWorkspaceId) ?? WORKSPACES[0];
	const normalizedSearch = searchQuery.trim().toLocaleLowerCase();
	const selectedAccount = ACCOUNTS.find((account) => account.email === selectedAccountEmail) ?? ACCOUNTS[0];
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	const filteredFavorites = filterItems(FAVORITES);
	const filteredWorkspaceItems = filterItems(WORKSPACE_ITEMS);
	const filteredRecentItems = filterItems(RECENT_ITEMS);
	const hasResults =
		filteredFavorites.length > 0 || filteredWorkspaceItems.length > 0 || filteredRecentItems.length > 0;
	function openSidebar(): void {
		if (!isOpen) sidebarService.toggleSidebar();
	}
	function filterItems<T extends { label: string }>(items: readonly T[]): T[] {
		const query = normalizedSearch;
		return query ? items.filter((item) => item.label.toLocaleLowerCase().includes(query)) : [...items];
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar collapsible="icon">
					<SidebarHeader>
						<SidebarMenu>
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											size="lg"
											type="button"
											tooltip="Switch workspace"
											aria-label={'Switch workspace, current workspace ' + selectedWorkspace.name}>
											<span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold">
												{selectedWorkspace.initials}
											</span>
											{isOpen ? (
												<>
													<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
														<span className="truncate font-medium">{selectedWorkspace.name}</span>
														<span className="text-muted-foreground truncate text-xs">{selectedWorkspace.plan}</span>
													</span>
													<ChevronsUpDownIcon className="ml-auto" />
												</>
											) : null}
										</SidebarMenuButton>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-56" side={menuSide}>
										<DropdownMenuLabel>Workspaces</DropdownMenuLabel>
										{workspaces.map((workspace, index) => (
											<DropdownMenuItem key={workspace.id} onClick={() => setSelectedWorkspaceId(workspace.id)}>
												<span className="bg-muted flex size-7 items-center justify-center rounded-md text-xs font-semibold">
													{workspace.initials}
												</span>
												<span className="grid min-w-0 flex-1 text-left">
													<span className="truncate">{workspace.name}</span>
													<span className="text-muted-foreground text-xs">{workspace.plan}</span>
												</span>
											</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
						{isOpen ? (
							<div className="px-2">
								<InputGroup>
									<InputGroupInput
										type="search"
										aria-label="Search workspace navigation"
										placeholder="Search..."
										ngModel={searchQuery}
										onChange={(e) => {
											const event = e.target.value;
											setSearchQuery(event);
										}}
									/>
									<InputGroupAddon>
										<SearchIcon />
									</InputGroupAddon>
									<InputGroupAddon align="inline-end">
										<Kbd>⌘K</Kbd>
									</InputGroupAddon>
								</InputGroup>
							</div>
						) : (
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										tooltip="Search"
										aria-label="Open sidebar search"
										onClick={() => openSidebar()}>
										<SearchIcon />
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						)}
						<SidebarMenu>
							<SidebarMenuItem className="px-2 group-data-[collapsible=icon]:px-0">
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<Button className="w-full" type="button" aria-label="Create new" size={isOpen ? 'sm' : 'icon-sm'}>
											<PlusIcon />
											{isOpen ? <span>Create new</span> : null}
										</Button>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-48" side={menuSide}>
										<DropdownMenuItem>
											<FolderKanbanIcon /> Project
										</DropdownMenuItem>
										<DropdownMenuItem>
											<ListTodoIcon /> Task
										</DropdownMenuItem>
										<DropdownMenuItem>
											<UsersIcon /> Team
										</DropdownMenuItem>
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						{hasResults ? (
							<>
								{filteredFavorites.length ? (
									<SidebarGroup>
										<SidebarGroupLabel>Favorites</SidebarGroupLabel>
										<SidebarMenu>
											{filteredFavorites.map((item, index) => (
												<SidebarMenuItem key={item.id}>
													<SidebarMenuButton
														type="button"
														tooltip={item.label}
														aria-label={item.label + (item.badge ? ', ' + item.badge + ' unread' : '')}
														isActive={activeDestination === item.id}
														onClick={() => setActiveDestination(item.id)}>
														<item.icon />
														<span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
														{item.badge ? (
															<SidebarMenuBadge className="rounded-full bg-red-600 text-white group-data-[collapsible=icon]:hidden">
																{item.badge}
															</SidebarMenuBadge>
														) : null}
													</SidebarMenuButton>
												</SidebarMenuItem>
											))}
										</SidebarMenu>
									</SidebarGroup>
								) : null}
								{filteredWorkspaceItems.length ? (
									<SidebarGroup>
										<SidebarGroupLabel>Workspace</SidebarGroupLabel>
										<SidebarMenu>
											{filteredWorkspaceItems.map((item, index) => (
												<SidebarMenuItem key={item.id}>
													<SidebarMenuButton
														type="button"
														tooltip={item.label}
														aria-label={item.label + (item.badge ? ', ' + item.badge + ' updates' : '')}
														isActive={activeDestination === item.id}
														onClick={() => setActiveDestination(item.id)}>
														<item.icon />
														<span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
														{item.badge ? (
															<SidebarMenuBadge className="group-data-[collapsible=icon]:hidden">
																{item.badge}
															</SidebarMenuBadge>
														) : null}
													</SidebarMenuButton>
												</SidebarMenuItem>
											))}
										</SidebarMenu>
									</SidebarGroup>
								) : null}
								{filteredRecentItems.length ? (
									<SidebarGroup className="group-data-[collapsible=icon]:hidden">
										<SidebarGroupLabel>Recent projects</SidebarGroupLabel>
										<SidebarMenu>
											{filteredRecentItems.map((item, index) => (
												<SidebarMenuItem key={item.id}>
													<SidebarMenuButton
														type="button"
														aria-label={item.label + ', ' + item.status}
														isActive={activeDestination === item.id}
														onClick={() => setActiveDestination(item.id)}>
														<item.icon />
														<span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
														<span className="flex items-center gap-1.5 text-xs">
															<span className={cn('size-1.5 rounded-full', item.dotClass)} aria-hidden="true" />
															<span className="sr-only">{item.status}</span>
														</span>
													</SidebarMenuButton>
												</SidebarMenuItem>
											))}
										</SidebarMenu>
									</SidebarGroup>
								) : null}
							</>
						) : isOpen ? (
							<div className="mx-3 flex flex-col items-start gap-2 rounded-lg border border-dashed p-3" role="status">
								<div className="flex items-center gap-2 text-sm font-medium">
									<SearchIcon /> No matching navigation
								</div>
								<p className="text-muted-foreground text-xs">Try another term or clear your search.</p>
								<Button type="button" size="xs" variant="outline" onClick={() => setSearchQuery('')}>
									Clear search
								</Button>
							</div>
						) : null}
					</SidebarContent>
					<SidebarFooter>
						<div className="group-data-[collapsible=icon]:hidden">
							<div className="flex items-center justify-between px-2 pb-2">
								<div className="flex -space-x-2">
									{teammates.map((teammate, index) => (
										<Avatar key={teammate.name} className="border-sidebar size-7 border-2">
											<AvatarImage src={teammate.avatar} alt={teammate.name} />
											<AvatarFallback>{teammate.initials}</AvatarFallback>
										</Avatar>
									))}
								</div>
								<span className="text-muted-foreground text-xs">3 online</span>
							</div>
						</div>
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
														htmlFor={'sidebar-04-' + account.email}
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
															id={'sidebar-04-' + account.email}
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
								<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-04']}>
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
