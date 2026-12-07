import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Kbd } from '@/components/ui/kbd';
import { ScrollArea } from '@/components/ui/scroll-area';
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
	SidebarTrigger,
} from '@/components/ui/sidebar';
import {
	ArchiveIcon,
	BadgeDollarSignIcon,
	BanknoteArrowDownIcon,
	ChartNoAxesColumnIncreasingIcon,
	ChartSplineIcon,
	ChevronDownIcon,
	ChevronsUpDownIcon,
	ContactIcon,
	CreditCardIcon,
	ExternalLinkIcon,
	HouseIcon,
	LayersIcon,
	MessageCircleQuestionMarkIcon,
	SearchIcon,
	SettingsIcon,
} from 'lucide-react';
import { useState } from 'react';

const WORKSPACES = [
	{
		id: 'olivia-martin',
		name: 'Olivia Martin',
		initials: 'OM',
		email: 'olivia.martin@example.com',
		avatar: 'assets/avatars/olivia-rhye.jpg',
	},
	{
		id: 'jackson-lee',
		name: 'Jackson Lee',
		initials: 'JL',
		email: 'jackson.lee@example.com',
		avatar: 'assets/avatars/james-gouse.jpg',
	},
	{
		id: 'isabella-nguyen',
		name: 'Isabella Nguyen',
		initials: 'IN',
		email: 'isabella.nguyen@example.com',
		avatar: 'assets/avatars/candice-wu.jpg',
	},
] as const;

type WorkspaceId = (typeof WORKSPACES)[number]['id'];

const DEFAULT_WORKSPACE = WORKSPACES[0];

const SIDEBAR_ITEMS = [
	{
		id: 'dashboard',
		title: 'Dashboard',
		icon: HouseIcon,
	},
	{
		id: 'accounts',
		title: 'Accounts',
		icon: ChartNoAxesColumnIncreasingIcon,
	},
	{
		id: 'cards',
		title: 'Cards',
		icon: CreditCardIcon,
	},
	{
		id: 'transaction',
		title: 'Transaction',
		icon: BadgeDollarSignIcon,
	},
	{
		id: 'spend-groups',
		title: 'Spend Groups',
		icon: LayersIcon,
	},
	{
		id: 'integrations',
		title: 'Integrations',
		icon: ChartSplineIcon,
	},
	{
		id: 'payees',
		title: 'Payees',
		icon: ContactIcon,
	},
	{
		id: 'invoices',
		title: 'Invoices',
		icon: ArchiveIcon,
	},
] as const;

type SidebarItemId = (typeof SIDEBAR_ITEMS)[number]['id'];
const sidebarItems = SIDEBAR_ITEMS;
const workspaces = WORKSPACES;

export function Sidebar12({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<WorkspaceId>(DEFAULT_WORKSPACE.id);
	const [activeItemId, setActiveItemId] = useState<SidebarItemId>('dashboard');
	// TODO @let
	const currentWorkspace = selectedWorkspace;
	// TODO @let
	const isActive = activeItemId === item.id;
	const selectedWorkspace = WORKSPACES.find((workspace) => workspace.id === selectedWorkspaceId) ?? DEFAULT_WORKSPACE;
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	function selectSidebarItem(itemId: SidebarItemId): void {
		setActiveItemId(itemId);
	}
	function selectWorkspace(workspaceId: WorkspaceId): void {
		setSelectedWorkspaceId(workspaceId);
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar className="*:data-[slot='sidebar-container']:border-none" collapsible="icon">
					<SidebarHeader className="pt-4">
						<SidebarMenu>
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											size="lg"
											type="button"
											tooltip="Switch workspace"
											aria-label={'Switch workspace, current workspace ' + currentWorkspace.name}>
											<img className="size-8 rounded-md" src="assets/logos/logo-square.svg" alt="SimUI" />
											{isOpen ? (
												<>
													<span className="flex flex-1 items-center justify-between">
														<span className="font-medium">SimUI Inc.</span>
														<Avatar className="border-sidebar border-2">
															<AvatarImage src={currentWorkspace.avatar} alt={currentWorkspace.name} />
															<AvatarFallback>{currentWorkspace.initials}</AvatarFallback>
														</Avatar>
													</span>
													<ChevronsUpDownIcon className="ms-auto" />
												</>
											) : null}
										</SidebarMenuButton>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-56" side={menuSide}>
										<DropdownMenuLabel>Workspaces</DropdownMenuLabel>
										{workspaces.map((workspace, index) => (
											<DropdownMenuItem key={workspace.id} onClick={() => selectWorkspace(workspace.id)}>
												<Avatar className="border-sidebar border-2">
													<AvatarImage src={workspace.avatar} alt={workspace.name} />
													<AvatarFallback>{workspace.initials}</AvatarFallback>
												</Avatar>
												<span className="grid min-w-0 flex-1 text-left">
													<span className="truncate">{workspace.name}</span>
													<span className="text-muted-foreground truncate text-xs">{workspace.email}</span>
												</span>
											</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup className="pl-4">
							<SidebarMenu>
								<li className="mb-2 group-data-[collapsible=icon]:hidden">
									<InputGroup>
										<InputGroupInput type="search" aria-label="Search navigation" placeholder="Search..." />
										<InputGroupAddon>
											<SearchIcon />
										</InputGroupAddon>
										<InputGroupAddon align="inline-end">
											<Kbd>⌘K</Kbd>
										</InputGroupAddon>
									</InputGroup>
								</li>
								{sidebarItems.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											className="hover:bg-background active:bg-background data-active:bg-background opacity-60 data-active:opacity-100 data-active:shadow-xs"
											type="button"
											isActive={isActive}
											aria-pressed={isActive}
											onClick={() => selectSidebarItem(item.id)}>
											<item.icon />
											<span>{item.title}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroup>
					</SidebarContent>
					<SidebarFooter>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton
									className="hover:bg-background active:bg-background data-active:bg-background opacity-60 data-active:opacity-100 data-active:shadow-xs"
									type="button">
									<MessageCircleQuestionMarkIcon /> Help &amp; support
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton
									className="hover:bg-background active:bg-background data-active:bg-background opacity-60 data-active:opacity-100 data-active:shadow-xs"
									type="button">
									<SettingsIcon /> Settings
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarFooter>
				</Sidebar>
				<SidebarInset>
					<div className="bg-sidebar flex max-h-svh flex-1 pt-2">
						<div className="flex w-full flex-col overflow-hidden">
							<ScrollArea className="flex min-h-0 flex-1 flex-col rounded-none">
								<div className="bg-sidebar sticky top-0 flex items-center justify-between px-6 py-2">
									<div className="flex items-center gap-2">
										<SidebarTrigger className="bg-sidebar md:hidden" type="button" variant="outline" size="icon">
											<span className="sr-only">Toggle sidebar</span>
										</SidebarTrigger>
										<div className="flex flex-col">
											<span>Hey, {currentWorkspace.name.split(' ')[0]}!</span>
											<span className="text-muted-foreground text-sm">Monday, 10 August, 2026</span>
										</div>
									</div>
									<div className="flex gap-2">
										{showFullscreenButton ? (
											<Button variant="outline" asChild>
												<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-12']}>
													View fullscreen <ExternalLinkIcon />
												</a>
											</Button>
										) : null}
										<Button type="button" variant="outline" aria-label="Select reporting period">
											<span className="max-md:hidden">This month</span>
											<ChevronDownIcon />
										</Button>
										<Button type="button" aria-label="Move money">
											<span className="max-md:hidden">Move money</span>
											<BanknoteArrowDownIcon />
										</Button>
									</div>
								</div>
								<div className="flex flex-col gap-4 px-4 pt-2 pb-4">
									<div className="grid grid-cols-[6fr_4fr] gap-4">
										<div className="bg-background h-60 rounded-3xl shadow-sm" />
										<div className="bg-background h-60 rounded-3xl shadow-sm" />
									</div>
									<div className="bg-background h-50 rounded-3xl shadow-sm" />
									<div className="bg-background h-100 rounded-3xl shadow-sm" />
								</div>
							</ScrollArea>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
