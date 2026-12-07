import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs03() {
	return (
		<div>
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList
					className="[&>button]:data-[state=active]:bg-primary [&>button]:data-[state=active]:text-primary-foreground grid w-full grid-cols-3 bg-transparent [&>button]:px-3 [&>button]:py-1.5 [&>button]:data-[state=active]:rounded-full [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<TabsTrigger value="tab01">Tab 1</TabsTrigger>
					<TabsTrigger value="tab02">Tab 2</TabsTrigger>
					<TabsTrigger value="tab03">Tab 3</TabsTrigger>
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
