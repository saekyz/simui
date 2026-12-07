import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs07() {
	return (
		<div className="w-full">
			<Tabs defaultValue="tab01">
				<TabsList
					className="relative h-auto w-full gap-0.5 bg-transparent p-0 [&>button]:mr-0 [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<div className="bg-border absolute bottom-[0.5px] h-px w-full" />
					<TabsTrigger
						className="border-border bg-muted dark:data-[state=active]:bg-background data-[state=active]:border-b-background flex-none overflow-hidden rounded-b-none px-3 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none"
						value="tab01">
						Tab 1
					</TabsTrigger>
					<TabsTrigger
						className="border-border bg-muted dark:data-[state=active]:bg-background data-[state=active]:border-b-background flex-none overflow-hidden rounded-b-none px-3 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none"
						value="tab02">
						Tab 2
					</TabsTrigger>
					<TabsTrigger
						className="border-border bg-muted dark:data-[state=active]:bg-background data-[state=active]:border-b-background flex-none overflow-hidden rounded-b-none px-3 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none"
						value="tab03">
						Tab 3
					</TabsTrigger>
				</TabsList>
				<TabsContent value="tab01">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Tab 1</p>
				</TabsContent>
				<TabsContent value="tab02">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Tab 2</p>
				</TabsContent>
				<TabsContent value="tab03">
					<p className="text-muted-foreground p-4 text-center text-xs">Content for Tab 3</p>
				</TabsContent>
			</Tabs>
		</div>
	);
}
