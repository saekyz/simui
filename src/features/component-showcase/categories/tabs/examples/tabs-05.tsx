import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs05() {
	return (
		<div>
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList className="h-auto w-full rounded-none border-b bg-transparent px-0 py-1" aria-label="tabs example">
					<TabsTrigger
						className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab01">
						Tab 1
					</TabsTrigger>
					<TabsTrigger
						className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
						value="tab02">
						Tab 2
					</TabsTrigger>
					<TabsTrigger
						className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary! data-[state=active]:hover:bg-accent relative border-none px-3 py-2 after:absolute after:inset-x-0 after:-bottom-0.5! after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none! data-[state=active]:after:opacity-100 dark:data-[state=active]:bg-transparent"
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
