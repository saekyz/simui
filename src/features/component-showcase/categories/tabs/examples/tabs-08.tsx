import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HouseIcon, PackageIcon, PanelsTopLeftIcon } from 'lucide-react';

export function Tabs08() {
	return (
		<div>
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList className="h-auto w-full p-0.5" aria-label="tabs example">
					<TabsTrigger className="gap-1.5" value="tab01">
						<HouseIcon className="size-4" /> Overview
					</TabsTrigger>
					<TabsTrigger className="gap-1.5" value="tab02">
						<PanelsTopLeftIcon className="size-4" /> Project{' '}
						<Badge className="bg-primary/15 px-1.5" variant="secondary">
							3
						</Badge>
					</TabsTrigger>
					<TabsTrigger className="gap-1.5" value="tab03">
						<PackageIcon className="size-4" /> Package <Badge>New</Badge>
					</TabsTrigger>
				</TabsList>
				<TabsContent value="tab01">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Overview</p>
				</TabsContent>
				<TabsContent value="tab02">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Project</p>
				</TabsContent>
				<TabsContent value="tab03">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Package</p>
				</TabsContent>
			</Tabs>
		</div>
	);
}
