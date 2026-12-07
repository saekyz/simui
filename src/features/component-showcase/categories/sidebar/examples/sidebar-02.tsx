import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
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
	BookOpenIcon,
	ChartColumnBigIcon,
	ChevronRightIcon,
	ChevronsUpDownIcon,
	ExternalLinkIcon,
	FolderOpenDotIcon,
	HouseIcon,
	LayoutListIcon,
	LogOutIcon,
	MessageCircleQuestionMarkIcon,
	PanelTopIcon,
	PlusIcon,
	SearchIcon,
	SettingsIcon,
	UserIcon,
} from 'lucide-react';
import { useState } from 'react';

const sidebarItems = [
	{
		title: 'Home',
		icon: HouseIcon,
		items: [
			{ title: 'Overview', url: '.' },
			{ title: 'Activity', url: '.' },
		],
	},
	{
		title: 'Dashboard',
		icon: ChartColumnBigIcon,
		items: [
			{ title: 'Analytics', url: '.' },
			{ title: 'Reports', url: '.' },
		],
	},
	{
		title: 'Projects',
		icon: FolderOpenDotIcon,
		items: [
			{ title: 'All projects', url: '.' },
			{ title: 'Archived', url: '.' },
		],
	},
	{
		title: 'Tasks',
		icon: LayoutListIcon,
		items: [
			{ title: 'My tasks', url: '.' },
			{ title: 'Assigned to me', url: '.' },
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

export function Sidebar02({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [expandedItem, setExpandedItemState] = useState<string | null>('Home');
	const [value, setValue] = useState('mathilde.lewis@simui.com');
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const selectedAccount = accounts.find((account) => account.email === value) ?? accounts[0];
	function setExpandedItem(itemTitle: string, expanded: boolean): void {
		setExpandedItemState(expanded ? itemTitle : null);
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar collapsible="icon">
					<SidebarHeader>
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
						<div className="px-2 group-data-[collapsible=icon]:hidden">
							<InputGroup>
								<InputGroupInput type="search" aria-label="Search navigation" placeholder="Search..." />
								<InputGroupAddon>
									<SearchIcon />
								</InputGroupAddon>
								<InputGroupAddon align="inline-end">
									<Kbd>⌘K</Kbd>
								</InputGroupAddon>
							</InputGroup>
						</div>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup>
							<SidebarMenu>
								{sidebarItems.map((item, index) => (
									<Collapsible key={item.title} asChild>
										<SidebarMenuItem
											className="group/collapsible"
											expanded={expandedItem === item.title}
											onExpandedChange={(event) => setExpandedItem(item.title, event)}>
											<CollapsibleTrigger asChild>
												<SidebarMenuButton type="button">
													<item.icon className="text-muted-foreground!" />
													<span>{item.title}</span>
													<ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[collapsible=icon]:hidden group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none" />
												</SidebarMenuButton>
											</CollapsibleTrigger>
											<CollapsibleContent asChild>
												<SidebarMenuSub>
													{item.items.map((subItem, index) => (
														<SidebarMenuSubItem key={subItem.title}>
															<SidebarMenuSubButton href={subItem.url}>
																<span>{subItem.title}</span>
															</SidebarMenuSubButton>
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
							<SidebarMenuItem>
								<SidebarMenuButton type="button">
									<SettingsIcon className="text-muted-foreground!" /> Settings
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton type="button">
									<MessageCircleQuestionMarkIcon className="text-muted-foreground!" /> Support{' '}
									<Badge className="ml-auto gap-1.5 rounded-sm" variant="outline">
										<span className="size-1.5 rounded-full bg-emerald-500" />
										<span>Online</span>
									</Badge>
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton type="button">
									<PanelTopIcon className="text-muted-foreground!" /> Open in browser{' '}
									<ExternalLinkIcon className="text-muted-foreground! ml-auto" />
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											className="h-14 rounded-xl border p-2 group-data-[collapsible=icon]:rounded-none! group-data-[collapsible=icon]:border-0! group-data-[collapsible=icon]:bg-transparent! group-data-[collapsible=icon]:hover:bg-transparent!"
											size="lg"
											type="button"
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
														htmlFor={'sidebar-02-' + account.email}
														onClick={(event) => event.stopPropagation()}>
														<div className="flex flex-1 gap-2">
															<div className="relative">
																<Avatar className="size-10 rounded-full">
																	<AvatarImage alt={account.name} src={account.avatar} />
																	<AvatarFallback className="bg-primary text-primary-foreground">
																		{account.initials}
																	</AvatarFallback>
																</Avatar>
																<div className="border-background absolute top-7.5 right-0 size-3 rounded-full border-2 bg-emerald-500" />
															</div>
															<div className="grid flex-1 text-left text-sm leading-tight">
																<span className="truncate font-medium">{account.name}</span>
																<span className="text-muted-foreground truncate text-xs">{account.email}</span>
															</div>
														</div>
														<RadioGroupItem
															className="gap-x-0"
															id={'sidebar-02-' + account.email}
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
								<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-02']}>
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
