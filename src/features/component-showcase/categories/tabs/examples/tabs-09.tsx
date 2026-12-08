import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HouseIcon, PackageIcon, PanelsTopLeftIcon } from 'lucide-react';

export function Tabs09() {
	return (
		<div>
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList
					className="[&>button]:data-[state=active]:bg-primary [&>button]:dark:data-[state=active]:bg-primary [&>button]:data-[state=active]:text-primary-foreground [&>button]:dark:data-[state=active]:text-primary-foreground grid w-full grid-cols-3 bg-transparent [&>button]:data-[state=active]:rounded-full [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<TabsTrigger className="flex gap-2 font-normal" value="tab01">
						<HouseIcon className="size-4" /> Overview
					</TabsTrigger>
					<TabsTrigger className="flex gap-2 font-normal" value="tab02">
						<PanelsTopLeftIcon className="size-4" /> Projects
					</TabsTrigger>
					<TabsTrigger className="flex gap-2 font-normal" value="tab03">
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
