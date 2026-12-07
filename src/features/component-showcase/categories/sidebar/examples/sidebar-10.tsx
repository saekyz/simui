import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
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
	BriefcaseBusinessIcon,
	BrushCleaningIcon,
	EllipsisIcon,
	EllipsisVerticalIcon,
	ExternalLinkIcon,
	HandshakeIcon,
	MessageCircleIcon,
	MoonIcon,
	PlusIcon,
	ReceiptTextIcon,
	SearchIcon,
	SunIcon,
	UsersIcon,
	XIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const SIDEBAR_ITEMS = [
	{
		id: 'job-post',
		title: 'Job post',
		icon: BriefcaseBusinessIcon,
	},
	{
		id: 'applicants',
		title: 'Applicants',
		icon: UsersIcon,
	},
	{
		id: 'engagements',
		title: 'Engagements',
		icon: HandshakeIcon,
	},
	{
		id: 'invoices',
		title: 'Invoices',
		icon: ReceiptTextIcon,
	},
] as const;

const TEAMMATES = [
	{ name: 'Mathilde Lewis', initials: 'ML', avatar: '/assets/avatars/mathilde-lewis.png' },
	{ name: 'Olivia Rhye', initials: 'OR', avatar: '/assets/avatars/olivia-rhye.jpg' },
	{ name: 'Phoenix Baker', initials: 'PB', avatar: '/assets/avatars/phoenix-baker.jpg' },
] as const;

const APPLICANT_COLUMNS = [
	{
		id: 'applicants',
		title: 'Applicants',
		statusClass: 'bg-amber-500',
		people: [
			{
				id: 'alex-stanton',
				name: 'Alex Stanton',
				initials: 'AS',
				avatar: '/assets/avatars/alex-stanton.png',
				match: 84,
				role: 'Product Designer',
				location: 'New York, NY',
			},
			{
				id: 'anna-white',
				name: 'Anna White',
				initials: 'AW',
				avatar: '/assets/avatars/anna-white.png',
				match: 81,
				role: 'Product Designer',
				location: 'Austin, TX',
			},
			{
				id: 'marcus-levin',
				name: 'Marcus Levin',
				initials: 'ML',
				avatar: '/assets/avatars/marcus-levin.png',
				match: 76,
				role: 'Product Designer',
				location: 'Portland, OR',
			},
		],
	},
	{
		id: 'shortlist',
		title: 'Shortlist',
		statusClass: 'bg-yellow-500',
		people: [
			{
				id: 'candice-wu',
				name: 'Candice Wu',
				initials: 'CW',
				avatar: '/assets/avatars/candice-wu.jpg',
				match: 92,
				role: 'Product Designer',
				location: 'San Francisco, CA',
			},
			{
				id: 'james-gouse',
				name: 'James Gouse',
				initials: 'JG',
				avatar: '/assets/avatars/james-gouse.jpg',
				match: 89,
				role: 'Product Designer',
				location: 'Seattle, WA',
			},
		],
	},
	{
		id: 'interview',
		title: 'Interview',
		statusClass: 'bg-emerald-500',
		people: [
			{
				id: 'jessica-lambert',
				name: 'Jessica Lambert',
				initials: 'JL',
				avatar: '/assets/avatars/jessica-lambert.png',
				match: 96,
				role: 'Product Designer',
				location: 'Boston, MA',
			},
			{
				id: 'julia-philips',
				name: 'Julia Philips',
				initials: 'JP',
				avatar: '/assets/avatars/julia-philips.png',
				match: 94,
				role: 'Product Designer',
				location: 'Chicago, IL',
			},
		],
	},
] as const;
const sidebarItems = SIDEBAR_ITEMS;
const applicantColumns = APPLICANT_COLUMNS;
const teammates = TEAMMATES;

export function Sidebar10({ showFullscreenButton = true }: { showFullscreenButton?: boolean }) {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	const [activeItem, setActiveItem] = useState<(typeof SIDEBAR_ITEMS)[number]['id']>('job-post');
	return (
		<div className="relative">
			<SidebarProvider className="relative bg-(--custom-background)">
				<header className="absolute z-11 flex w-full items-center gap-2 px-6 py-4">
					<img className="size-10 rounded-md" src="/assets/logos/logo-square.svg" alt="SimUI" />
					<SidebarTrigger className="bg-sidebar md:hidden" type="button" variant="secondary" size="icon">
						<span className="sr-only">Toggle sidebar</span>
					</SidebarTrigger>
					<Button className="bg-sidebar" type="button" variant="secondary" size="lg" aria-label="Search">
						<SearchIcon />
						<span className="max-md:hidden">Search</span>
					</Button>
					<Button className="bg-sidebar" type="button" variant="secondary" size="lg" aria-label="Create job">
						<PlusIcon />
						<span className="max-md:hidden">Create Job</span>
					</Button>
					<div className="flex h-10 w-4 items-center justify-center py-2">
						<Separator orientation="vertical" />
					</div>
					<Button className="bg-sidebar max-md:hidden" type="button" variant="secondary" size="lg">
						<BrushCleaningIcon /> Job Postings <XIcon className="ml-2" />
					</Button>
					<Button className="bg-sidebar max-md:hidden" type="button" variant="secondary" size="lg">
						<BrushCleaningIcon /> Product Designer <XIcon className="ml-2" />
					</Button>
					<Button className="bg-sidebar" type="button" variant="secondary" size="lg" aria-label="Open more filters">
						<EllipsisIcon />
					</Button>
					{showFullscreenButton ? (
						<Button className="ml-auto gap-2" variant="outline" size="sm" asChild>
							<Link target="_blank" rel="noopener noreferrer" to="/components/sidebar/view/sidebar-10">
								View fullscreen <ExternalLinkIcon />
							</Link>
						</Button>
					) : null}
				</header>
				<Sidebar
					className="*:data-[slot='sidebar-container']:border-none *:data-[slot='sidebar-container']:pt-18 *:data-[slot='sidebar-container']:pb-4 *:data-[slot='sidebar-container']:pl-4 **:data-[slot='sidebar-inner']:rounded-s-4xl"
					collapsible="icon">
					<SidebarHeader>
						<div className="flex flex-col gap-3 border-b py-4 pl-4">
							<div className="flex items-center justify-between">
								<BrushCleaningIcon className="size-6" />
								<Button type="button" size="icon" variant="ghost" aria-label="Open job options">
									<EllipsisVerticalIcon />
								</Button>
							</div>
							<h2 className="text-lg">Product Designer</h2>
							<div className="flex -space-x-2">
								{teammates.map((teammate, index) => (
									<Avatar key={teammate.name} className="border-sidebar size-7 border-2">
										<AvatarImage src={teammate.avatar} alt={teammate.name} />
										<AvatarFallback>{teammate.initials}</AvatarFallback>
									</Avatar>
								))}
							</div>
							<div className="flex items-center gap-2">
								<span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
								<span className="text-muted-foreground text-sm">Open</span>
							</div>
							<div className="flex items-center gap-2">
								<span className="size-2 rounded-full bg-indigo-500" aria-hidden="true" />
								<span className="text-muted-foreground text-sm">Ongoing Engagement</span>
							</div>
						</div>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup className="pl-5">
							<SidebarMenu>
								{sidebarItems.map((item, index) => (
									<SidebarMenuItem key={item.id}>
										<SidebarMenuButton
											type="button"
											isActive={activeItem === item.id}
											aria-pressed={activeItem === item.id}
											onClick={() => setActiveItem(item.id)}>
											<item.icon className="text-muted-foreground!" />
											<span>{item.title}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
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
							<SidebarMenuItem className="flex justify-start pb-2 pl-2">
								<div className="bg-background inline-flex h-18 w-10 rounded-full p-1 shadow-sm">
									<RadioGroup
										className="group after:bg-muted relative grid h-full w-full grid-rows-2 gap-0 after:absolute after:inset-x-0 after:h-1/2 after:rounded-full after:shadow-sm after:transition-[translate,box-shadow] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=dark]:after:translate-y-0 data-[state=light]:after:translate-y-full after:motion-reduce:transition-none"
										aria-label="Theme"
										data-state={theme}
										value={theme}
										onValueChange={(event) => {
											setTheme(event as 'light' | 'dark');
										}}>
										<label
											className="has-data-[state=unchecked]:text-muted-foreground has-focus-visible:ring-ring z-10 flex cursor-pointer items-center justify-center rounded-full has-focus-visible:ring-2"
											htmlFor="sidebar-10-dark-theme">
											<MoonIcon className="text-xl" />
											<RadioGroupItem
												className="sr-only"
												value="dark"
												id="sidebar-10-dark-theme"
												aria-label="Use dark theme"
											/>
										</label>
										<label
											className="has-data-[state=unchecked]:text-muted-foreground has-focus-visible:ring-ring z-10 flex cursor-pointer items-center justify-center rounded-full has-focus-visible:ring-2"
											htmlFor="sidebar-10-light-theme">
											<SunIcon className="text-xl" />
											<RadioGroupItem
												className="sr-only"
												value="light"
												id="sidebar-10-light-theme"
												aria-label="Use light theme"
											/>
										</label>
									</RadioGroup>
								</div>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarFooter>
				</Sidebar>
				<SidebarInset className="max-h-svh bg-(--custom-background) pt-18 pr-4 pb-4 max-md:pl-4">
					<div className="bg-sidebar flex min-h-0 flex-1 overflow-hidden rounded-e-4xl py-2 pr-2 pl-2 max-md:rounded-s-4xl">
						<div className="bg-background flex min-h-0 w-full flex-col overflow-hidden rounded-4xl shadow-sm">
							<span className="px-6 py-4 text-lg">Applicants</span>
							<div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden px-4 pb-4 lg:grid-cols-2 xl:grid-cols-3">
								{applicantColumns.map((column, index) => (
									<section
										key={column.id}
										className="bg-sidebar flex min-h-0 flex-col gap-4 overflow-hidden rounded-2xl border shadow-xs">
										<div className="flex items-center gap-2 px-6 pt-4">
											<span className={cn('size-2 rounded-full', column.statusClass)} aria-hidden="true" />
											<h2 className="text-muted-foreground text-sm">{column.title}</h2>
											<Badge variant="ghost">{column.people.length}</Badge>
										</div>
										<ScrollArea className="min-h-0 flex-1 rounded-none">
											<div className="flex flex-col gap-3 px-4 pb-4">
												{column.people.map((person, index) => (
													<article
														key={person.id}
														className="bg-background flex w-full flex-col gap-3 rounded-4xl p-4"
														aria-labelledby={'sidebar-10-person-' + person.id}>
														<div className="flex justify-between gap-3">
															<div className="flex min-w-0 flex-col items-start gap-1">
																<h3 className="truncate text-sm" id={'sidebar-10-person-' + person.id}>
																	{person.name}
																</h3>
																<Badge
																	className="h-fit gap-2 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:hover:bg-emerald-900"
																	variant="outline">
																	<span className="truncate text-emerald-600 select-none">{person.match}% Match</span>
																</Badge>
															</div>
															<Avatar className="border-sidebar border-2" size="lg">
																<AvatarImage src={person.avatar} alt={person.name} />
																<AvatarFallback>{person.initials}</AvatarFallback>
															</Avatar>
														</div>
														<dl className="flex flex-col gap-1 text-sm">
															<div className="flex justify-between gap-3">
																<dt className="text-muted-foreground/60">Role</dt>
																<dd className="text-muted-foreground truncate text-right">{person.role}</dd>
															</div>
															<div className="flex justify-between gap-3">
																<dt className="text-muted-foreground/60">Location</dt>
																<dd className="text-muted-foreground truncate text-right">{person.location}</dd>
															</div>
														</dl>
													</article>
												))}
											</div>
										</ScrollArea>
									</section>
								))}
							</div>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
