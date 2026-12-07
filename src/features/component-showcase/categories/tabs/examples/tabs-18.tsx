import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs18() {
	return (
		<div className="w-full max-w-[600px]">
			<Tabs className="flex w-full flex-row gap-2" defaultValue="tab01" orientation="vertical">
				<TabsList
					className="mt-0 h-auto flex-col gap-1 rounded-none border-l bg-transparent p-0"
					aria-label="tabs example">
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative w-full justify-start rounded-none border-none after:absolute after:inset-y-0 after:-start-px! after:w-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab01">
						Overview
					</TabsTrigger>
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative w-full justify-start rounded-none border-none after:absolute after:inset-y-0 after:-start-px! after:w-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab02">
						Project
					</TabsTrigger>
					<TabsTrigger
						className="data-[state=active]:after:bg-primary! relative w-full justify-start rounded-none border-none after:absolute after:inset-y-0 after:-start-px! after:w-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab03">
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
