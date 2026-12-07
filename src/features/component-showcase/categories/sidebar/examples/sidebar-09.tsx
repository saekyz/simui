import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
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
import { cn } from '@/lib/utils';
import {
	BellIcon,
	BookOpenIcon,
	Building2Icon,
	CalendarSyncIcon,
	ChartColumnBigIcon,
	ChevronsUpDownIcon,
	EllipsisIcon,
	EllipsisVerticalIcon,
	ExternalLinkIcon,
	FolderSearchIcon,
	HouseIcon,
	ListTodoIcon,
	LogOutIcon,
	MailIcon,
	MessageCircleIcon,
	PlusIcon,
	SearchIcon,
	SettingsIcon,
	UserIcon,
	UsersIcon,
	WorkflowIcon,
	XIcon,
	ZapIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const ITEM_GROUPS = [
	[
		{ title: 'Home', icon: HouseIcon },
		{ title: 'Dashboard', icon: ChartColumnBigIcon },
		{ title: 'Mail', icon: MailIcon },
	],
	[
		{ title: 'Company', icon: Building2Icon },
		{ title: 'Team members', icon: UsersIcon },
		{ title: 'Workflows', icon: WorkflowIcon },
		{ title: 'Messages', icon: MessageCircleIcon },
		{ title: 'Tasks', icon: ListTodoIcon },
	],
	[
		{ title: 'Folder search', icon: FolderSearchIcon },
		{ title: 'Automations', icon: ZapIcon },
		{ title: 'Calendar sync', icon: CalendarSyncIcon },
		{ title: 'Settings', icon: SettingsIcon },
	],
] as const;

type ItemTitle = (typeof ITEM_GROUPS)[number][number]['title'];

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
const itemGroups = ITEM_GROUPS;
const accounts = ACCOUNTS;

export function Sidebar09({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [selectedItem, setSelectedItem] = useState<ItemTitle>('Home');
	const [value, setValue] = useState('mathilde.lewis@simui.com');
	const [showCta, setShowCta] = useState(true);
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	const isOpen = sidebarService.open();
	const selectedAccount = accounts.find((account) => account.email === value) ?? accounts[0];
	function closeCta(): void {
		setShowCta(false);
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar className="block" collapsible="icon" sidebarContainerClass="flex">
					<SidebarHeader>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton size="lg" type="button" tooltip="SimUI Inc">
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
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton type="button" tooltip="Search" aria-label="Open sidebar search">
									<SearchIcon />
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent className="gap-0">
						{itemGroups.map((group, index) => (
							<SidebarGroup key={group}>
								<div className="mb-4 px-1">
									<div className="bg-border h-px" />
								</div>
								<SidebarMenu>
									{group.map((item, index) => (
										<SidebarMenuItem key={item.title} className="relative">
											{selectedItem === item.title ? (
												<div className="absolute -left-px h-full py-2">
													<div className="bg-primary h-full w-0.5 rounded-full" />
												</div>
											) : null}
											<SidebarMenuButton
												className={cn({ 'ring-muted-foreground/30 ring-1': selectedItem === item.title })}
												type="button"
												tooltip={item.title}
												isActive={selectedItem === item.title}
												aria-pressed={selectedItem === item.title}
												onClick={() => setSelectedItem(item.title)}>
												<item.icon className="text-muted-foreground!" /> {item.title}
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroup>
						))}
					</SidebarContent>
					<SidebarFooter>
						<SidebarMenu>
							{showCta ? (
								<SidebarMenuItem className="grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-200 ease-in-out group-data-[collapsible=icon]:hidden motion-reduce:transition-none">
									<div className="min-h-0 overflow-hidden">
										<div className="bg-muted/70 flex flex-col gap-2 rounded-xl p-3">
											<div className="flex justify-between">
												<span className="text-sm font-semibold">Used space</span>
												<Button
													type="button"
													size="icon-xs"
													variant="ghost"
													aria-label="Dismiss storage usage notice"
													onClick={() => closeCta()}>
													<XIcon />
												</Button>
											</div>
											<p className="text-muted-foreground text-xs">
												Your team has used 80% of your available space. Need more?
											</p>
											<Progress className="bg-muted-foreground/30 w-full" value="80" aria-label="Storage used" />
											<div className="flex justify-end">
												<Button type="button" size="xs" variant="ghost" onClick={() => closeCta()}>
													Dismiss
												</Button>
												<Button type="button" size="xs" variant="outline">
													Upgrade plan
												</Button>
											</div>
										</div>
									</div>
								</SidebarMenuItem>
							) : null}
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											className="h-14 rounded-xl border p-2 group-data-[collapsible=icon]:rounded-none! group-data-[collapsible=icon]:border-0! group-data-[collapsible=icon]:bg-transparent! group-data-[collapsible=icon]:hover:bg-transparent!"
											size="lg"
											type="button"
											tooltip={selectedAccount.name}
											aria-label={'Open account menu for ' + selectedAccount.name}>
											<div className="relative">
												<Avatar>
													<AvatarImage src={selectedAccount.avatar} alt={selectedAccount.name} />
													<AvatarFallback className="bg-primary text-primary-foreground">
														{selectedAccount.initials}
													</AvatarFallback>
												</Avatar>
												<div
													className="border-background absolute top-5.5 right-0 size-3 rounded-full border-2 bg-emerald-500"
													aria-hidden="true"
												/>
											</div>
											{isOpen ? (
												<>
													<div className="grid flex-1 text-left text-sm leading-tight">
														<span className="truncate font-medium">{selectedAccount.name}</span>
														<span className="text-muted-foreground truncate text-xs">{selectedAccount.email}</span>
													</div>
													<ChevronsUpDownIcon className="ml-auto text-base" />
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
												value={value}
												onValueChange={setValue}>
												{accounts.map((account, index) => (
													<Label
														key={account.email}
														className="hover:bg-muted/70 flex items-start gap-2 rounded-lg p-2"
														htmlFor={'sidebar-09-' + account.email}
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
															id={'sidebar-09-' + account.email}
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
				<SidebarInset className="gap-4">
					<header className="flex h-12 items-center justify-between border-b px-4">
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem>
									<BreadcrumbLink className="flex items-center gap-2" asChild>
										<Link to="/home">
											<SettingsIcon className="size-4" />
											<span className="max-md:hidden">Settings</span>
										</Link>
									</BreadcrumbLink>
								</BreadcrumbItem>
								<BreadcrumbSeparator className="flex items-center" />
								<BreadcrumbItem>
									<BreadcrumbLink className="max-md:hidden" asChild>
										<Link to="/components">Notification Center</Link>
									</BreadcrumbLink>
									<span className="flex items-center md:hidden">
										<EllipsisIcon className="size-4" />
										<span className="sr-only">Notification Center</span>
									</span>
								</BreadcrumbItem>
								<BreadcrumbSeparator className="flex items-center" />
								<BreadcrumbItem>
									<BreadcrumbPage>Notification Preferences</BreadcrumbPage>
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
						<div className="flex gap-1">
							{showFullscreenButton ? (
								<Button className="gap-2" variant="outline" size="sm" asChild>
									<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-09']}>
										View fullscreen <ExternalLinkIcon />
									</a>
								</Button>
							) : null}
							<Button className="max-md:hidden" type="button" size="icon-sm" variant="ghost" aria-label="Open messages">
								<div className="relative flex items-center">
									<MailIcon />
									<span
										className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-red-600 dark:bg-red-500"
										aria-hidden="true"
									/>
								</div>
							</Button>
							<Button
								className="max-md:hidden"
								type="button"
								size="icon-sm"
								variant="ghost"
								aria-label="Open notifications">
								<div className="relative flex items-center">
									<BellIcon />
									<span
										className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-red-600 dark:bg-red-500"
										aria-hidden="true"
									/>
								</div>
							</Button>
							<Button type="button" size="icon-sm" variant="ghost" aria-label="Open more options">
								<EllipsisVerticalIcon />
							</Button>
						</div>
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
