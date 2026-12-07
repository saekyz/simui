import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Kbd } from '@/components/ui/kbd';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
} from '@/components/ui/sidebar';
import {
	ActivityIcon,
	ArchiveIcon,
	BellIcon,
	BookOpenIcon,
	ChartColumnBigIcon,
	ChartLineIcon,
	CircleCheckBigIcon,
	CircleUserRoundIcon,
	Clock3Icon,
	EllipsisVerticalIcon,
	ExternalLinkIcon,
	FolderClockIcon,
	FolderKanbanIcon,
	FolderOpenDotIcon,
	HouseIcon,
	LayoutListIcon,
	ListChecksIcon,
	LogOutIcon,
	MessageCircleQuestionMarkIcon,
	PanelTopIcon,
	PlusIcon,
	ScanIcon,
	SettingsIcon,
	Share2Icon,
	StarIcon,
	UserIcon,
	UserRoundCheckIcon,
	XIcon,
} from 'lucide-react';
import * as React from 'react';
import { useState } from 'react';

const sidebarItems = [
	{
		title: 'Home',
		icon: HouseIcon,
		items: [
			{ title: 'Overview', url: '.', icon: HouseIcon, badge: null },
			{ title: 'Recent activity', url: '.', icon: ActivityIcon, badge: null },
			{ title: 'Favorites', url: '.', icon: StarIcon, badge: null },
		],
	},
	{
		title: 'Dashboard',
		icon: ChartColumnBigIcon,
		items: [
			{ title: 'Overview', url: '.', icon: ScanIcon, badge: null },
			{ title: 'Notifications', url: '.', icon: BellIcon, badge: 10 },
			{ title: 'Analytics', url: '.', icon: ChartLineIcon, badge: null },
			{ title: 'Saved reports', url: '.', icon: StarIcon, badge: null },
			{ title: 'Scheduled reports', url: '.', icon: Clock3Icon, badge: null },
			{ title: 'User reports', url: '.', icon: CircleUserRoundIcon, badge: null },
		],
	},
	{
		title: 'Projects',
		icon: FolderOpenDotIcon,
		items: [
			{ title: 'All projects', url: '.', icon: FolderKanbanIcon, badge: null },
			{ title: 'Recent projects', url: '.', icon: FolderClockIcon, badge: null },
			{ title: 'Shared with me', url: '.', icon: Share2Icon, badge: null },
			{ title: 'Archive', url: '.', icon: ArchiveIcon, badge: null },
		],
	},
	{
		title: 'Tasks',
		icon: LayoutListIcon,
		items: [
			{ title: 'My tasks', url: '.', icon: ListChecksIcon, badge: null },
			{ title: 'Assigned to me', url: '.', icon: UserRoundCheckIcon, badge: null },
			{ title: 'Completed', url: '.', icon: CircleCheckBigIcon, badge: null },
			{ title: 'Archived', url: '.', icon: ArchiveIcon, badge: null },
		],
	},
] as const;
const accounts = [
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

export function Sidebar03({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [activeSidebarItem, setActiveSidebarItem] = useState<(typeof this.sidebarItems)[number] | null>(null);
	const [selectedAccountEmail, setSelectedAccountEmail] = useState<string>(accounts[0].email);
	const [showStorageCta, setShowStorageCta] = useState(true);
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	const selectedAccount = accounts.find((account) => account.email === selectedAccountEmail) ?? accounts[0];
	function dismissStorageCta(): void {
		setShowStorageCta(false);
	}
	function onSidebarFocusOut(event: React.FocusEvent): void {
		const nextTarget = event.relatedTarget as HTMLElement | null;
		if (!nextTarget || !(event.currentTarget as HTMLElement).contains(nextTarget)) {
			setActiveSidebarItem(null);
		}
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar collapsible="icon" variant="floating">
					<div
						className="relative flex size-full flex-col"
						onMouseLeave={() => setActiveSidebarItem(null)}
						onBlur={(event) => onSidebarFocusOut(event)}>
						<SidebarHeader className="p-3">
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton size="lg" type="button">
										<div className="flex gap-2">
											<img className="size-8 rounded-md" src="assets/logos/logo-square.svg" alt="SimUI" />
											<div className="grid flex-1 text-left text-sm leading-tight">
												<span className="truncate font-medium">SimUI Inc</span>
												<span className="truncate text-xs">Enterprise</span>
											</div>
										</div>
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarHeader>
						<SidebarContent>
							<SidebarGroup>
								<SidebarMenu>
									{sidebarItems.map((item, index) => (
										<SidebarMenuItem key={item.title} className="flex justify-center">
											<SidebarMenuButton
												type="button"
												aria-controls="sidebar-03-subpanel"
												aria-label={item.title}
												aria-expanded={activeSidebarItem === item}
												isActive={activeSidebarItem === item}
												onMouseEnter={() => setActiveSidebarItem(item)}
												onFocus={() => setActiveSidebarItem(item)}>
												<item.icon className="text-muted-foreground!" />
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroup>
						</SidebarContent>
						<SidebarFooter>
							<SidebarMenu>
								<SidebarMenuItem className="flex justify-center">
									<SidebarMenuButton type="button" tooltip="Settings" aria-label="Settings">
										<SettingsIcon className="text-muted-foreground!" />
									</SidebarMenuButton>
								</SidebarMenuItem>
								<SidebarMenuItem className="flex justify-center">
									<SidebarMenuButton type="button" tooltip="Support" aria-label="Support">
										<MessageCircleQuestionMarkIcon className="text-muted-foreground!" />
									</SidebarMenuButton>
								</SidebarMenuItem>
								<SidebarMenuItem className="flex justify-center">
									<SidebarMenuButton type="button" tooltip="Open in browser" aria-label="Open in browser">
										<PanelTopIcon className="text-muted-foreground!" />
									</SidebarMenuButton>
								</SidebarMenuItem>
								<SidebarMenuItem className="flex justify-center">
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<button type="button" aria-label={'Open account menu for ' + selectedAccount.name}>
												<div className="relative">
													<Avatar size="lg">
														<AvatarImage src={selectedAccount.avatar} alt={selectedAccount.name} />
														<AvatarFallback className="bg-primary text-primary-foreground">
															{selectedAccount.initials}
														</AvatarFallback>
													</Avatar>
													<div
														className="border-background absolute top-7.5 right-0 size-3 rounded-full border-2 bg-emerald-500"
														aria-hidden="true"
													/>
												</div>
											</button>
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
															htmlFor={'sidebar-03-' + account.email}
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
																id={'sidebar-03-' + account.email}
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
						{(() => {
							const activeItem = activeSidebarItem;
							return activeItem ? (
								<aside
									className="text-sidebar-foreground absolute inset-y-0 left-full -z-10 -ml-2 hidden w-[calc(16rem+1rem)] md:block"
									id="sidebar-03-subpanel"
									aria-label="Secondary navigation">
									<div className="border-sidebar-border bg-sidebar flex size-full flex-col justify-between rounded-r-xl border border-l-0 pt-3 pr-3 pl-5">
										<div className="flex flex-col gap-2">
											<h3 className="text-lg font-semibold">{activeItem.title}</h3>
											<nav aria-label={activeItem.title + ' navigation'}>
												<ul className="flex flex-col gap-1">
													{activeItem.items.map((subItem, index) => (
														<li key={subItem.title}>
															<a
																className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-sidebar-ring flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-150 ease-in-out outline-none focus-visible:ring-2 motion-reduce:transition-none"
																href={subItem.url}>
																<subItem.icon className="text-muted-foreground text-base" />
																<span className="truncate">{subItem.title}</span>
																{subItem.badge ? (
																	<Badge className="ml-auto rounded-full" variant="outline">
																		{subItem.badge}
																	</Badge>
																) : null}
															</a>
														</li>
													))}
												</ul>
											</nav>
										</div>
										<div className="flex flex-col gap-3 pb-2">
											{activeItem.title === 'Home' && showStorageCta ? (
												<div className="grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none">
													<div className="min-h-0 overflow-hidden">
														<div className="bg-sidebar-accent flex flex-col gap-2 rounded-xl p-3">
															<div className="flex justify-between">
																<span className="text-sm font-semibold">Used space</span>
																<Button
																	type="button"
																	size="icon-xs"
																	variant="ghost"
																	aria-label="Dismiss storage usage notice"
																	onClick={() => dismissStorageCta()}>
																	<XIcon />
																</Button>
															</div>
															<p className="text-muted-foreground text-xs">
																Your team has used 80% of your available space. Need more?
															</p>
															<Progress
																className="bg-muted-foreground/30 w-full"
																value="80"
																aria-label="Storage used"
															/>
															<div className="flex justify-end">
																<Button type="button" size="xs" variant="ghost" onClick={() => dismissStorageCta()}>
																	Dismiss
																</Button>
																<Button type="button" size="xs" variant="outline">
																	Upgrade plan
																</Button>
															</div>
														</div>
													</div>
												</div>
											) : null}
											<div className="flex justify-between">
												<div className="grid flex-1 text-left text-sm leading-tight">
													<span className="truncate font-medium">{selectedAccount.name}</span>
													<span className="text-muted-foreground truncate text-xs">{selectedAccount.email}</span>
												</div>
												<Button type="button" size="icon-sm" variant="ghost" aria-label="Open account actions">
													<EllipsisVerticalIcon className="text-muted-foreground" />
												</Button>
											</div>
										</div>
									</div>
								</aside>
							) : null;
						})()}
					</div>
				</Sidebar>
				<SidebarInset>
					<header className="flex h-12 items-center justify-end px-4">
						{showFullscreenButton ? (
							<Button className="gap-2" variant="outline" size="sm" asChild>
								<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-03']}>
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
