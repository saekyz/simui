import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartLineIcon, HouseIcon, PackageIcon, PanelsTopLeftIcon, SettingsIcon, UsersIcon } from 'lucide-react';

export function Tabs12() {
	return (
		<div className="w-full max-w-[400px]">
			<Tabs className="w-full" defaultValue="tab01">
				<ScrollArea orientation="horizontal" viewportClassName="pb-2.5">
					<TabsList
						className="w-full rounded-none border-b bg-transparent px-0 py-1 group-data-horizontal/tabs:h-11"
						aria-label="tabs example">
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab01">
							<HouseIcon className="size-4" /> Overview
						</TabsTrigger>
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab02">
							<PanelsTopLeftIcon className="size-4" /> Project{' '}
							<Badge className="bg-primary/15 px-1.5" variant="secondary">
								3
							</Badge>
						</TabsTrigger>
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab03">
							<PackageIcon className="size-4" /> Package <Badge>New</Badge>
						</TabsTrigger>
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab04">
							<UsersIcon className="size-4" /> Team
						</TabsTrigger>
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab05">
							<ChartLineIcon className="size-4" /> Insights
						</TabsTrigger>
						<TabsTrigger
							className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-1.5 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
							value="tab06">
							<SettingsIcon className="size-4" /> Settings
						</TabsTrigger>
					</TabsList>
				</ScrollArea>
				<TabsContent value="tab01">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Overview</p>
				</TabsContent>
				<TabsContent value="tab02">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Projects</p>
				</TabsContent>
				<TabsContent value="tab03">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Packages</p>
				</TabsContent>
				<TabsContent value="tab04">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Team</p>
				</TabsContent>
				<TabsContent value="tab05">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Insights</p>
				</TabsContent>
				<TabsContent value="tab06">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Settings</p>
				</TabsContent>
			</Tabs>
		</div>
	);
}
