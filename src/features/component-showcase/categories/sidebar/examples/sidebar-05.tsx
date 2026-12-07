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
	SidebarGroupLabel,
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
	BookOpenIcon,
	CalendarDaysIcon,
	ChartColumnBigIcon,
	ChartLineIcon,
	ChevronsUpDownIcon,
	Clock3Icon,
	ExternalLinkIcon,
	FileTextIcon,
	FolderKanbanIcon,
	HouseIcon,
	ListChecksIcon,
	LogOutIcon,
	PlusIcon,
	SettingsIcon,
	UserIcon,
	UsersIcon,
} from 'lucide-react';
import { useState } from 'react';

const PROJECTS = [
	{
		id: 'website-refresh',
		name: 'Website refresh',
		mark: 'WR',
		status: 'On track',
		statusClass: 'bg-emerald-500',
		progress: 72,
		completedTasks: 18,
		totalTasks: 25,
		dueDate: 'Due Aug 18',
		members: [
			{ name: 'Mathilde Lewis', initials: 'ML', avatar: 'assets/avatars/mathilde-lewis.png' },
			{ name: 'Olivia Rhye', initials: 'OR', avatar: 'assets/avatars/olivia-rhye.jpg' },
			{ name: 'Phoenix Baker', initials: 'PB', avatar: 'assets/avatars/phoenix-baker.jpg' },
		],
		milestones: [
			{ id: 'content', label: 'Content handoff', date: 'Aug 8', state: 'Ready', dotClass: 'bg-emerald-500' },
			{ id: 'qa', label: 'QA review', date: 'Aug 13', state: 'Upcoming', dotClass: 'bg-amber-500' },
		],
	},
	{
		id: 'mobile-launch',
		name: 'Mobile launch',
		mark: 'ML',
		status: 'Attention',
		statusClass: 'bg-amber-500',
		progress: 0,
		completedTasks: 0,
		totalTasks: 16,
		dueDate: 'Due Sep 4',
		members: [],
		milestones: [],
	},
	{
		id: 'design-audit',
		name: 'Design audit',
		mark: 'DA',
		status: 'Complete',
		statusClass: 'bg-emerald-500',
		progress: 100,
		completedTasks: 12,
		totalTasks: 12,
		dueDate: 'Completed Jul 29',
		members: [{ name: 'Alex Stanton', initials: 'AS', avatar: 'assets/avatars/alex-stanton.png' }],
		milestones: [
			{ id: 'archive', label: 'Archive delivered', date: 'Jul 29', state: 'Complete', dotClass: 'bg-emerald-500' },
		],
	},
] as const;

const NAVIGATION = [
	{ id: 'overview', label: 'Overview', icon: HouseIcon },
	{ id: 'board', label: 'Board', icon: FolderKanbanIcon },
	{ id: 'timeline', label: 'Timeline', icon: ChartLineIcon },
	{ id: 'files', label: 'Files', icon: FileTextIcon },
	{ id: 'reports', label: 'Reports', icon: ChartColumnBigIcon },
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
const projects = PROJECTS;
const navigation = NAVIGATION;
const accounts = ACCOUNTS;

export function Sidebar05({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	// TODO inject: private readonly sidebarService = inject(HlmSidebarService);
	const [selectedProjectId, setSelectedProjectId] = useState<(typeof PROJECTS)[number]['id']>(PROJECTS[0].id);
	const [activeDestination, setActiveDestination] = useState<(typeof NAVIGATION)[number]['id']>('overview');
	const [selectedAccountEmail, setSelectedAccountEmail] = useState<string>(ACCOUNTS[0].email);
	const selectedProject = PROJECTS.find((project) => project.id === selectedProjectId) ?? PROJECTS[0];
	const selectedAccount = ACCOUNTS.find((account) => account.email === selectedAccountEmail) ?? ACCOUNTS[0];
	const isOpen = sidebarService.isMobile() ? sidebarService.openMobile() : sidebarService.open();
	const menuSide = sidebarService.isMobile() ? 'top' : 'right';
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
											tooltip="Switch project"
											aria-label={'Switch project, current project ' + selectedProject.name}>
											<span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold">
												{selectedProject.mark}
											</span>
											{isOpen ? (
												<>
													<span className="grid min-w-0 flex-1 text-left text-sm leading-tight">
														<span className="truncate font-medium">{selectedProject.name}</span>
														<span className="text-muted-foreground flex items-center gap-1.5 truncate text-xs">
															<span
																className={cn('size-1.5 rounded-full', selectedProject.statusClass)}
																aria-hidden="true"
															/>{' '}
															{selectedProject.status}
														</span>
													</span>
													<ChevronsUpDownIcon className="ml-auto" />
												</>
											) : null}
										</SidebarMenuButton>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-60" side={menuSide}>
										<DropdownMenuLabel>Projects</DropdownMenuLabel>
										{projects.map((project, index) => (
											<DropdownMenuItem key={project.id} onClick={() => setSelectedProjectId(project.id)}>
												<span className="bg-muted flex size-7 items-center justify-center rounded-md text-xs font-semibold">
													{project.mark}
												</span>
												<span className="min-w-0 flex-1 truncate">{project.name}</span>
												<span className="text-muted-foreground text-xs">{project.progress}%</span>
											</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
						<SidebarMenu>
							<SidebarMenuItem>
								<DropdownMenu>
									<DropdownMenuTrigger asChild>
										<Button className="w-full" type="button" aria-label="Create new" size={isOpen ? 'sm' : 'icon-sm'}>
											<PlusIcon />
											{isOpen ? <span>Add new</span> : null}
										</Button>
									</DropdownMenuTrigger>
									<DropdownMenuContent className="min-w-48" side={menuSide}>
										<DropdownMenuItem>
											<ListChecksIcon /> Task
										</DropdownMenuItem>
										<DropdownMenuItem>
											<CalendarDaysIcon /> Milestone
										</DropdownMenuItem>
										<DropdownMenuItem>
											<FileTextIcon /> File
										</DropdownMenuItem>
										<DropdownMenuItem>
											<UsersIcon /> Teammate
										</DropdownMenuItem>
									</DropdownMenuContent>
								</DropdownMenu>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>
					<SidebarContent>
						<section className="group-data-[collapsible=icon]:hidden" aria-label="Project health">
							<div className="border-sidebar-border bg-sidebar-accent/60 mx-3 flex flex-col gap-3 rounded-xl border p-3">
								<div className="flex items-center justify-between gap-2">
									<span className="text-sm font-semibold">Project health</span>
									<Badge className="gap-1.5" variant="outline">
										<span className={cn('size-1.5 rounded-full', selectedProject.statusClass)} aria-hidden="true" />{' '}
										{selectedProject.status}
									</Badge>
								</div>
								<div className="flex items-end justify-between gap-2">
									<span className="text-2xl font-semibold">{selectedProject.progress}%</span>
									<span className="text-muted-foreground text-xs">
										{selectedProject.completedTasks}/{selectedProject.totalTasks} tasks
									</span>
								</div>
								<Progress
									className="bg-muted-foreground/20 w-full"
									value={selectedProject.progress}
									aria-label={selectedProject.name + ' progress'}
									indicatorClassName="transition-transform duration-150 ease-out motion-reduce:transition-none"
								/>
								<div className="text-muted-foreground flex items-center justify-between gap-2 text-xs">
									<span className="flex items-center gap-1">
										<Clock3Icon /> {selectedProject.dueDate}
									</span>
									<span>{selectedProject.members.length} members</span>
								</div>
								{selectedProject.members.length ? (
									<div className="flex -space-x-2" aria-label="Project members">
										{selectedProject.members.map((member, index) => (
											<Avatar key={member.name} className="border-sidebar size-7 border-2">
												<AvatarImage src={member.avatar} alt={member.name} />
												<AvatarFallback>{member.initials}</AvatarFallback>
											</Avatar>
										))}
									</div>
								) : (
									<p className="text-muted-foreground text-xs">No teammates assigned yet.</p>
								)}
							</div>
						</section>
						<SidebarGroup>
							<SidebarGroupLabel>Project</SidebarGroupLabel>
							<SidebarMenu>
								{navigation.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											type="button"
											tooltip={item.label}
											aria-label={item.label}
											isActive={activeDestination === item.id}
											onClick={() => setActiveDestination(item.id)}>
											<item.icon />
											<span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroup>
						<SidebarGroup className="group-data-[collapsible=icon]:hidden">
							<SidebarGroupLabel>Upcoming milestones</SidebarGroupLabel>
							{selectedProject.milestones.length ? (
								<SidebarMenu>
									{selectedProject.milestones.map((milestone, index) => (
										<SidebarMenuItem key={milestone.id}>
											<SidebarMenuButton
												type="button"
												aria-label={milestone.label + ', ' + milestone.state + ', ' + milestone.date}>
												<span className={cn('size-2 rounded-full', milestone.dotClass)} aria-hidden="true" />
												<span className="min-w-0 flex-1 truncate text-left">{milestone.label}</span>
												<span className="text-muted-foreground text-xs">{milestone.date}</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							) : (
								<p className="text-muted-foreground px-2 text-xs" role="status">
									No upcoming milestones.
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
														htmlFor={'sidebar-05-' + account.email}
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
															id={'sidebar-05-' + account.email}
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
								<a rel="noopener noreferrer" to={['/components/sidebar/view/sidebar-05']}>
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
