import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Tabs14() {
	return (
		<div className="w-full">
			<Tabs className="w-full" defaultValue="tab01">
				<TabsList
					className="[&>button]:data-[state=active]:bg-muted text-muted-foreground/70 mx-auto flex h-fit w-full max-w-xs items-center justify-center rounded-md bg-transparent p-0.5 group-data-horizontal/tabs:h-fit [&>button]:mr-0 [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<TabsTrigger className="flex-1 flex-col gap-1.5 p-3" value="tab01">
						<span className="bg-primary text-primary-foreground flex size-5 items-center justify-center rounded-full text-xs transition-opacity group-data-[state=inactive]:opacity-50 motion-reduce:transition-none">
							3
						</span>{' '}
						Overview
					</TabsTrigger>
					<TabsTrigger className="flex-1 flex-col gap-1.5 p-3" value="tab02">
						<span className="bg-primary text-primary-foreground flex size-5 items-center justify-center rounded-full text-xs transition-opacity group-data-[state=inactive]:opacity-50 motion-reduce:transition-none">
							0
						</span>{' '}
						Projects
					</TabsTrigger>
					<TabsTrigger className="flex-1 flex-col gap-1.5 p-3" value="tab03">
						<span className="bg-primary text-primary-foreground flex size-5 items-center justify-center rounded-full text-xs transition-opacity group-data-[state=inactive]:opacity-50 motion-reduce:transition-none">
							8
						</span>{' '}
						Packages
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
