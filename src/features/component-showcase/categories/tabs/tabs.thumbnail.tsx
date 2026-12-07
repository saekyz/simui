export function TabsThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex max-w-50 flex-col gap-4">
				<div className="bg-muted-foreground/12 flex rounded-lg p-0.5">
					<div className="from-card to-card/90 dark:from-background/90 dark:to-background rounded-[calc(var(--radius-lg)-1px)] bg-linear-to-b p-3 shadow-xs/5">
						<div className="bg-primary h-1.5 w-6 rounded-full" />
					</div>
					<div className="rounded-[calc(var(--radius-lg)-1px)] p-3">
						<div className="bg-muted-foreground/20 h-1.5 w-6 rounded-full" />
					</div>
					<div className="rounded-[calc(var(--radius-lg)-1px)] p-3">
						<div className="bg-muted-foreground/20 h-1.5 w-6 rounded-full" />
					</div>
				</div>
				<div className="flex flex-col gap-2">
					<div className="bg-muted-foreground/40 h-1.5 w-[70%] rounded-full" />
					<div className="bg-muted-foreground/20 h-1.5 rounded-full" />
				</div>
			</div>
		</div>
	);
}
