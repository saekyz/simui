import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { HouseIcon, PackageIcon, PanelsTopLeftIcon } from 'lucide-react';

export function Tabs15() {
	return (
		<div className="w-full">
			<Tabs className="flex w-full flex-col items-center" defaultValue="tab01">
				<TabsList className="h-auto w-fit p-0.5 group-data-horizontal/tabs:h-fit" aria-label="tabs example">
					<Tooltip>
						<TooltipTrigger asChild>
							<span className="inline-flex">
								<TabsTrigger className="size-10" value="tab01">
									<HouseIcon className="size-4" />
								</TabsTrigger>
							</span>
						</TooltipTrigger>
						<TooltipContent>
							<span className="flex items-center text-xs">Overview</span>
						</TooltipContent>
					</Tooltip>
					<span className="relative">
						<Tooltip>
							<TooltipTrigger asChild>
								<span className="inline-flex">
									<TabsTrigger className="size-10" value="tab02">
										<PanelsTopLeftIcon className="size-4" />
									</TabsTrigger>
								</span>
							</TooltipTrigger>
							<TooltipContent>
								<span className="flex items-center text-xs">Project</span>
							</TooltipContent>
						</Tooltip>
						<span className="bg-primary text-primary-foreground absolute top-1 right-0.5 flex size-4 items-center justify-center rounded-full text-xs transition-opacity group-data-[state=inactive]:opacity-50 motion-reduce:transition-none">
							3
						</span>
					</span>
					<Tooltip>
						<TooltipTrigger asChild>
							<span className="inline-flex">
								<TabsTrigger className="size-10" value="tab03">
									<PackageIcon className="size-4" />
								</TabsTrigger>
							</span>
						</TooltipTrigger>
						<TooltipContent>
							<span className="flex items-center text-xs">Packages</span>
						</TooltipContent>
					</Tooltip>
				</TabsList>
				<TabsContent value="tab01">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Overview</p>
				</TabsContent>
				<TabsContent value="tab02">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Project</p>
				</TabsContent>
				<TabsContent value="tab03">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Packages</p>
				</TabsContent>
			</Tabs>
		</div>
	);
}
