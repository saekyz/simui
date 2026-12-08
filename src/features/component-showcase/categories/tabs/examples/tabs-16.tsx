import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { HouseIcon, PackageIcon, PanelsTopLeftIcon } from 'lucide-react';

export function Tabs16() {
	return (
		<div className="w-full max-w-[600px]">
			<Tabs className="flex w-full flex-row gap-2" defaultValue="tab01" orientation="vertical">
				<TabsList className="mt-0 w-fit p-0.5" aria-label="tabs example">
					<div className="flex size-10 justify-center">
						<Tooltip>
							<TooltipTrigger asChild>
								<span className="flex size-full">
									<TabsTrigger value="tab01">
										<HouseIcon className="mx-auto size-4" />
									</TabsTrigger>
								</span>
							</TooltipTrigger>
							<TooltipContent>
								<span className="flex items-center text-xs">Overview</span>
							</TooltipContent>
						</Tooltip>
					</div>
					<div className="relative size-10">
						<Tooltip>
							<TooltipTrigger asChild>
								<span className="flex size-full">
									<TabsTrigger value="tab02">
										<PanelsTopLeftIcon className="mx-auto size-4" />
									</TabsTrigger>
								</span>
							</TooltipTrigger>
							<TooltipContent side="right">
								<span className="flex items-center text-xs">Project</span>
							</TooltipContent>
						</Tooltip>
						<span className="bg-primary text-primary-foreground absolute top-1 right-0.5 flex size-4 items-center justify-center rounded-full text-xs transition-opacity group-data-[state=inactive]:opacity-50 motion-reduce:transition-none">
							3
						</span>
					</div>
					<div className="relative size-10">
						<Tooltip>
							<TooltipTrigger asChild>
								<span className="flex size-full">
									<TabsTrigger value="tab03">
										<PackageIcon className="mx-auto size-4" />
									</TabsTrigger>
								</span>
							</TooltipTrigger>
							<TooltipContent side="right">
								<span className="flex items-center text-xs">Packages</span>
							</TooltipContent>
						</Tooltip>
					</div>
				</TabsList>
				<div className="grow rounded-md border text-start">
					<TabsContent className="mt-0" value="tab01">
						<p className="text-muted-foreground p-4 text-xs">Content for Overview</p>
					</TabsContent>
					<TabsContent className="mt-0" value="tab02">
						<p className="text-muted-foreground p-4 text-xs">Content for Project</p>
					</TabsContent>
					<TabsContent className="mt-0" value="tab03">
						<p className="text-muted-foreground p-4 text-xs">Content for Packages</p>
					</TabsContent>
				</div>
			</Tabs>
		</div>
	);
}
