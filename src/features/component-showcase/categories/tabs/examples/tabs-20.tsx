import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs20() {
	return (
		<div className="w-full max-w-[600px]">
			<Tabs className="flex w-full flex-row gap-2" defaultValue="tab01" orientation="vertical">
				<TabsList
					className="[&>button]:data-[state=active]:bg-muted mt-0 flex w-fit flex-col gap-1 bg-transparent [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<TabsTrigger className="w-full justify-start" value="tab01">
						Overview
					</TabsTrigger>
					<TabsTrigger className="w-full justify-start" value="tab02">
						Projects
					</TabsTrigger>
					<TabsTrigger className="w-full justify-start" value="tab03">
						Packages
					</TabsTrigger>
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
