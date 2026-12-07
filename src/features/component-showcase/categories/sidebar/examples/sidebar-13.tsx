import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { cn } from '@/lib/utils';
import {
	ActivityIcon,
	CableIcon,
	ChartNoAxesColumnIncreasingIcon,
	ChevronsUpDownIcon,
	ExternalLinkIcon,
	HouseIcon,
	KeyRoundIcon,
	LayoutTemplateIcon,
	MessageCircleQuestionMarkIcon,
	MousePointerClickIcon,
	PlusCircleIcon,
	SettingsIcon,
	UserStarIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const WORKSPACES = [
	{ id: 1, name: 'Design', color: 'bg-indigo-500' },
	{ id: 2, name: 'Marketing', color: 'bg-amber-500' },
	{ id: 3, name: 'Development', color: 'bg-sky-500' },
] as const;

const SIDEBAR_ITEMS = [
	{
		id: 'automation',
		title: 'Automation',
		icon: MousePointerClickIcon,
	},
	{
		id: 'connections',
		title: 'Connections',
		icon: CableIcon,
	},
	{
		id: 'activity',
		title: 'Activity',
		icon: ActivityIcon,
	},
	{
		id: 'templates',
		title: 'Templates',
		icon: LayoutTemplateIcon,
	},
	{
		id: 'credentials',
		title: 'Credentials',
		icon: KeyRoundIcon,
	},
	{
		id: 'usage',
		title: 'Usage',
		icon: ChartNoAxesColumnIncreasingIcon,
	},
] as const;

type WorkspaceId = (typeof WORKSPACES)[number]['id'];
const sidebarItems = SIDEBAR_ITEMS;
const workspaces = WORKSPACES;

export function Sidebar13({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [activeItem, setActiveItem] = useState<(typeof SIDEBAR_ITEMS)[number]['id']>('automation');
	const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<(typeof WORKSPACES)[number]['id']>(WORKSPACES[0].id);
	// TODO @let
	const currentWorkspace = selectedWorkspace;
	const selectedWorkspace = WORKSPACES.find((workspace) => workspace.id === selectedWorkspaceId) ?? WORKSPACES[0];
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
	function selectWorkspace(workspaceId: WorkspaceId): void {
		setSelectedWorkspaceId(workspaceId);
	}
	return (
		<div>
			<SidebarProvider>
				<Sidebar className="*:data-[slot='sidebar-container']:border-none" collapsible="icon">
					<SidebarHeader>
						<Card className="bg-muted w-full gap-0 rounded-2xl py-0">
							<CardHeader className="bg-muted flex items-center justify-between gap-3 px-1 py-1 shadow-none ring-0">
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<SidebarMenuButton
											className="hover:bg-muted-foreground/10 active:bg-muted-foreground/10 rounded-xl"
											size="lg"
											type="button"
											tooltip="Switch workspace"
											aria-label={'Switch workspace, current workspace ' + currentWorkspace.name}>
											<span className={cn(currentWorkspace.color)}>
												<img className="size-full mix-blend-screen" src="assets/logos/logo-square.svg" alt="SimUI" />
											</span>
											{isOpen ? (
												<>
													<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
														<span className="text-muted-foreground truncate text-xs">Team</span>
														<span className="truncate font-medium">{currentWorkspace.name}</span>
													</span>
													<ChevronsUpDownIcon className="ml-auto" />
												</>
											) : null}
										</SidebarMenuButton>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-56" side={menuSide}>
										<DropdownMenuLabel>Workspaces</DropdownMenuLabel>
										{workspaces.map((workspace, index) => (
											<DropdownMenuItem key={workspace.id} onClick={() => selectWorkspace(workspace.id)}>
												<span className={cn(workspace.color)}>
													<img className="size-full mix-blend-screen" src="assets/logos/logo-square.svg" alt="SimUI" />
												</span>
												<span className="grid min-w-0 flex-1 text-left">
													<span className="truncate">{workspace.name} Team</span>
												</span>
											</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</CardHeader>
							<Card className="w-full gap-2 rounded-2xl p-2 shadow-none">
								<CardContent className="flex flex-col gap-3 border-b px-2 pt-2 pb-5">
									{workspaces.map((workspace, index) => (
										<div
											key={workspace.id}
											className="data-active:text-primary text-muted-foreground flex items-center justify-between data-active:font-medium"
											data-active={currentWorkspace.id === workspace.id}>
											<div className="flex items-center gap-2">
												<div className={cn(workspace.color)} />
												<div>{workspace.name} Team</div>
											</div>
											<Kbd>⌘+{workspace.id}</Kbd>
										</div>
									))}
								</CardContent>
								<CardFooter className="px-0">
									<Button className="w-full justify-start" type="button" variant="ghost">
										<PlusCircleIcon /> Create a team
									</Button>
								</CardFooter>
							</Card>
						</Card>
						<SidebarMenu className="px-2">
							<SidebarMenuItem>
								<SidebarMenuButton className="hover:bg-background active:bg-background" type="button">
									<UserStarIcon /> Customers
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup className="pt-0 pl-4">
							<SidebarMenu className="border-t pt-4">
								{sidebarItems.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											className="hover:bg-background active:bg-background data-active:bg-background opacity-80 data-active:opacity-100 data-active:shadow-xs"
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
					<div className="bg-sidebar flex max-h-svh flex-1 p-2">
						<div className="bg-background flex w-full flex-col overflow-hidden rounded-4xl shadow-sm">
							<ScrollArea className="flex min-h-0 flex-1 flex-col rounded-none">
								<div className="bg-background sticky top-0 flex items-center justify-between border-b px-6 py-3.5">
									<div className="flex flex-col gap-4">
										<Breadcrumb className="max-md:hidden">
											<BreadcrumbList>
												<BreadcrumbItem>
													<BreadcrumbLink className="flex items-center" asChild>
														<Link to="/home">
															<HouseIcon className="size-4" />
														</Link>
													</BreadcrumbLink>
												</BreadcrumbItem>
												<BreadcrumbSeparator className="flex items-center">/</BreadcrumbSeparator>
												<BreadcrumbItem>
													<BreadcrumbLink asChild>
														<Link to="/components">Payments</Link>
													</BreadcrumbLink>
												</BreadcrumbItem>
												<BreadcrumbSeparator className="flex items-center">/</BreadcrumbSeparator>
												<BreadcrumbItem>
													<BreadcrumbPage>Overview</BreadcrumbPage>
												</BreadcrumbItem>
											</BreadcrumbList>
										</Breadcrumb>
										<div className="flex items-center gap-2">
											<SidebarTrigger className="md:hidden" type="button" variant="outline" size="icon">
												<span className="sr-only">Toggle sidebar</span>
											</SidebarTrigger>
											<h1 className="text-2xl font-medium">Payments</h1>
										</div>
									</div>
									{showFullscreenButton ? (
										<Button className="ml-auto gap-2" variant="outline" asChild>
											<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-13']}>
												View fullscreen <ExternalLinkIcon />
											</a>
										</Button>
									) : null}
								</div>
								<div className="flex flex-col gap-4 p-4" />
							</ScrollArea>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
