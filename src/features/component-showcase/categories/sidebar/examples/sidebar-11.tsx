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
	{ id: 'olivia-martin', name: 'Olivia Martin', initials: 'OM', email: 'olivia.martin@example.com' },
	{ id: 'jackson-lee', name: 'Jackson Lee', initials: 'JL', email: 'jackson.lee@example.com' },
	{ id: 'isabella-nguyen', name: 'Isabella Nguyen', initials: 'IN', email: 'isabella.nguyen@example.com' },
] as const;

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
const sidebarItems = SIDEBAR_ITEMS;
const workspaces = WORKSPACES;

export function Sidebar11({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [activeItem, setActiveItem] = useState<(typeof SIDEBAR_ITEMS)[number]['id']>('dashboard');
	const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<(typeof WORKSPACES)[number]['id']>(WORKSPACES[0].id);
	// TODO @let
	const currentWorkspace = selectedWorkspace;
	const selectedWorkspace = WORKSPACES.find((workspace) => workspace.id === selectedWorkspaceId) ?? WORKSPACES[0];
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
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
													<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
														<span className="truncate font-medium">{currentWorkspace.name}</span>
														<span className="text-muted-foreground truncate text-xs">{currentWorkspace.email}</span>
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
							<SidebarMenu className="border-t pt-6">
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
											isActive={activeItem === item.id}
											aria-pressed={activeItem === item.id}
											onClick={() => setActiveItem(item.id)}>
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
					<div className="bg-sidebar flex max-h-svh flex-1 py-2 pr-2 pl-2">
						<div className="bg-background flex w-full flex-col overflow-hidden rounded-4xl shadow-sm">
							<ScrollArea className="flex min-h-0 flex-1 flex-col rounded-none">
								<div className="bg-background sticky top-0 flex items-center justify-between border-b px-4 py-3.5 md:px-6">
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
											<Button className="ml-auto gap-2" variant="outline" asChild>
												<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-11']}>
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
								<div className="flex flex-col gap-4 p-4">
									<div className="flex gap-4">
										<div className="h-60 flex-1 rounded-3xl border" />
										<div className="h-60 flex-1 rounded-3xl border" />
									</div>
									<div className="h-50 rounded-3xl border" />
									<div className="h-100 rounded-3xl border" />
								</div>
							</ScrollArea>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
