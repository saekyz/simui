import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HouseIcon, PackageIcon, PanelsTopLeftIcon } from 'lucide-react';

export function Tabs13() {
	return (
		<div>
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList
					className="text-muted-foreground/70 h-auto w-full rounded-none border-b bg-transparent p-0 group-data-horizontal/tabs:h-fit"
					aria-label="tabs example">
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative flex-col gap-2 rounded-none border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab01">
						<HouseIcon className="size-4" /> Overview
					</TabsTrigger>
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative flex-col gap-2 rounded-none border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab02">
						<PanelsTopLeftIcon className="size-4" /> Projects
					</TabsTrigger>
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative flex-col gap-2 rounded-none border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab03">
						<PackageIcon className="size-4" /> Packages
					</TabsTrigger>
				</TabsList>
				<TabsContent value="tab01">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Overview</p>
				</TabsContent>
				<TabsContent value="tab02">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Projects</p>
				</TabsContent>
				<TabsContent value="tab03">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Packages</p>
				</TabsContent>
			</Tabs>
		</div>
	);
}
