import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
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
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarTrigger,
} from '@/components/ui/sidebar';
import {
	BellIcon,
	BookOpenIcon,
	ChartColumnBigIcon,
	ChevronRightIcon,
	CircleDollarSignIcon,
	ExternalLinkIcon,
	LogOutIcon,
	MegaphoneIcon,
	MessageCircleIcon,
	MoonIcon,
	PackageIcon,
	PlusIcon,
	SearchIcon,
	SettingsIcon,
	StoreIcon,
	SunIcon,
	UserIcon,
	UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const SIDEBAR_ITEMS = [
	{
		id: 'dashboard',
		title: 'Dashboard',
		icon: ChartColumnBigIcon,
		items: [
			{ id: 'dashboard-overview', title: 'Overview' },
			{ id: 'dashboard-analytics', title: 'Analytics' },
			{ id: 'dashboard-reports', title: 'Reports' },
		],
	},
	{
		id: 'product',
		title: 'Product',
		icon: PackageIcon,
		items: [
			{ id: 'product-all', title: 'All products' },
			{ id: 'product-categories', title: 'Categories' },
			{ id: 'product-inventory', title: 'Inventory' },
		],
	},
	{
		id: 'customer',
		title: 'Customer',
		icon: UsersIcon,
		items: [
			{ id: 'customer-all', title: 'All customers' },
			{ id: 'customer-segments', title: 'Segments' },
			{ id: 'customer-reviews', title: 'Reviews' },
		],
	},
	{
		id: 'shop',
		title: 'Shop',
		icon: StoreIcon,
		items: [
			{ id: 'shop-orders', title: 'Orders' },
			{ id: 'shop-storefront', title: 'Storefront' },
			{ id: 'shop-locations', title: 'Locations' },
		],
	},
	{
		id: 'income',
		title: 'Income',
		icon: CircleDollarSignIcon,
		items: [
			{ id: 'income-revenue', title: 'Revenue' },
			{ id: 'income-transactions', title: 'Transactions' },
			{ id: 'income-payouts', title: 'Payouts' },
		],
	},
	{
		id: 'promote',
		title: 'Promote',
		icon: MegaphoneIcon,
		items: [
			{ id: 'promote-campaigns', title: 'Campaigns' },
			{ id: 'promote-discounts', title: 'Discounts' },
			{ id: 'promote-audience', title: 'Audience' },
		],
	},
] as const;

const ACCOUNTS = [
	{
		name: 'Mathilde Lewis',
		initials: 'ML',
		email: 'mathilde.lewis@simui.com',
		avatar: '/assets/avatars/mathilde-lewis.png',
	},
	{
		name: 'Olivia Rhye',
		initials: 'OR',
		email: 'olivia.rhye@simui.com',
		avatar: '/assets/avatars/olivia-rhye.jpg',
	},
] as const;
const sidebarItems = SIDEBAR_ITEMS;
const accounts = ACCOUNTS;

export function Sidebar07({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	const [activeItem, setActiveItem] = useState('dashboard-overview');
	const [expandedItem, setExpandedItemState] = useState<(typeof SIDEBAR_ITEMS)[number]['id'] | null>('dashboard');
	const [selectedAccountEmail, setSelectedAccountEmail] = useState<string>(ACCOUNTS[0].email);
	const selectedAccount = ACCOUNTS.find((account) => account.email === selectedAccountEmail) ?? ACCOUNTS[0];
	function setExpandedItem(itemId: (typeof SIDEBAR_ITEMS)[number]['id'], expanded: boolean): void {
		setExpandedItemState(expanded ? itemId : null);
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar className="*:data-[slot='sidebar-container']:border-none" collapsible="icon">
					<SidebarHeader>
						<SidebarMenu>
							<SidebarMenuItem>
								<div className="flex gap-2 p-2">
									<img className="size-10 rounded-md" src="/assets/logos/logo-square.svg" alt="SimUI" />
								</div>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup className="pl-5">
							<SidebarMenu>
								{sidebarItems.map((item, index) => (
									<Collapsible key={item.id} asChild>
										<SidebarMenuItem
											className="group/collapsible"
											expanded={expandedItem === item.id}
											onExpandedChange={(event) => setExpandedItem(item.id, event)}>
											<CollapsibleTrigger asChild>
												<SidebarMenuButton
													type="button"
													isActive={activeItem === item.id}
													onClick={() => setActiveItem(item.id)}>
													<item.icon className="text-muted-foreground!" />
													<span>{item.title}</span>
													<ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[collapsible=icon]:hidden group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none" />
												</SidebarMenuButton>
											</CollapsibleTrigger>
											<CollapsibleContent asChild>
												<SidebarMenuSub>
													{item.items.map((subItem, index) => (
														<SidebarMenuSubItem key={subItem.id} className="relative">
															<SidebarMenuSubButton
																className="data-active:bg-background! w-full"
																type="button"
																isActive={activeItem === subItem.id}
																onClick={() => setActiveItem(subItem.id)}
																asChild>
																<button>
																	<span>{subItem.title}</span>
																</button>
															</SidebarMenuSubButton>
															<div
																className="border-sidebar-border absolute top-0 -left-[11px] h-3.5 w-2.5 rounded-bl-lg border border-t-0 border-r-0"
																aria-hidden="true"
															/>
														</SidebarMenuSubItem>
													))}
												</SidebarMenuSub>
											</CollapsibleContent>
										</SidebarMenuItem>
									</Collapsible>
								))}
							</SidebarMenu>
						</SidebarGroup>
					</SidebarContent>
					<SidebarFooter>
						<SidebarMenu>
							<SidebarMenuItem className="flex justify-start pl-2">
								<Button
									className="bg-background rounded-full"
									type="button"
									size="icon-lg"
									variant="secondary"
									aria-label="Open support chat">
									<MessageCircleIcon />
								</Button>
							</SidebarMenuItem>
							<SidebarMenuItem className="flex justify-start pl-2">
								<div className="bg-background inline-flex h-18 w-10 rounded-full p-1 shadow-sm">
									<RadioGroup
										className="group after:bg-muted relative grid h-full w-full grid-rows-2 gap-0 after:absolute after:inset-x-0 after:h-1/2 after:rounded-full after:shadow-sm after:transition-[translate,box-shadow] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=dark]:after:translate-y-0 data-[state=light]:after:translate-y-full after:motion-reduce:transition-none"
										aria-label="Theme"
										data-state={theme}
										value={theme}
										onValueChange={(event) => {
											setTheme(event);
										}}>
										<label
											className="has-data-[state=unchecked]:text-muted-foreground has-[.cdk-keyboard-focused]:ring-ring z-10 flex cursor-pointer items-center justify-center rounded-full has-[.cdk-keyboard-focused]:ring-2"
											htmlFor="sidebar-07-dark-theme">
											<MoonIcon className="text-xl" />
											<RadioGroupItem
												className="sr-only"
												value="dark"
												id="sidebar-07-dark-theme"
												aria-label="Use dark theme"
											/>
										</label>
										<label
											className="has-data-[state=unchecked]:text-muted-foreground has-[.cdk-keyboard-focused]:ring-ring z-10 flex cursor-pointer items-center justify-center rounded-full has-[.cdk-keyboard-focused]:ring-2"
											htmlFor="sidebar-07-light-theme">
											<SunIcon className="text-xl" />
											<RadioGroupItem
												className="sr-only"
												value="light"
												id="sidebar-07-light-theme"
												aria-label="Use light theme"
											/>
										</label>
									</RadioGroup>
								</div>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarFooter>
				</Sidebar>
				<SidebarInset className="bg-sidebar pl-2">
					<header className="flex h-18 items-center justify-between pr-3">
						<SidebarTrigger className="md:hidden" type="button">
							<span className="sr-only">Toggle sidebar</span>
						</SidebarTrigger>
						<h1 className="text-xl font-semibold">Dashboard</h1>
						<div className="flex gap-2">
							{showFullscreenButton ? (
								<Button className="gap-2" variant="outline" asChild>
									<Link target="_blank" rel="noopener noreferrer" to="/components/sidebar/view/sidebar-07">
										View fullscreen <ExternalLinkIcon />
									</Link>
								</Button>
							) : null}
							<Button
								className="flex rounded-full md:hidden"
								type="button"
								variant="outline"
								size="icon"
								aria-label="Search">
								<SearchIcon />
							</Button>
							<InputGroup className="bg-background hidden rounded-full sm:flex">
								<InputGroupInput type="search" aria-label="Search navigation" placeholder="Search..." />
								<InputGroupAddon>
									<SearchIcon />
								</InputGroupAddon>
								<InputGroupAddon align="inline-end">
									<Kbd>⌘K</Kbd>
								</InputGroupAddon>
							</InputGroup>
							<Button className="rounded-full" type="button">
								Create
							</Button>
							<Button
								className="rounded-full"
								type="button"
								variant="outline"
								size="icon"
								aria-label="View notifications">
								<BellIcon />
							</Button>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<button type="button" aria-label={'Open account menu for ' + selectedAccount.name}>
										<div className="relative">
											<Avatar className="size-9">
												<AvatarImage src={selectedAccount.avatar} alt={selectedAccount.name} />
												<AvatarFallback className="bg-primary text-primary-foreground">
													{selectedAccount.initials}
												</AvatarFallback>
											</Avatar>
											<div
												className="border-background absolute top-6.5 right-0 size-3 rounded-full border-2 bg-emerald-500"
												aria-hidden="true"
											/>
										</div>
									</button>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="bg-muted min-w-60 rounded-lg p-0" align="end" side="bottom">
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
													htmlFor={'sidebar-07-' + account.email}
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
													<RadioGroupItem className="gap-x-0" id={'sidebar-07-' + account.email} value={account.email}>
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
						</div>
					</header>
					<div className="grid h-full grid-cols-1 gap-3 pr-3 pb-3 md:grid-cols-[7fr_3fr]">
						<div className="grid h-full grid-rows-[6fr_4fr] gap-3">
							<div className="bg-background size-full rounded-4xl shadow-sm" />
							<div className="bg-background size-full rounded-4xl shadow-sm" />
						</div>
						<div className="grid h-full grid-rows-[7fr_3fr] gap-3 max-md:hidden">
							<div className="bg-background size-full rounded-4xl shadow-sm" />
							<div className="bg-background size-full rounded-4xl shadow-sm" />
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
