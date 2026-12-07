export function EventCalendarThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="text-card-foreground relative flex w-full max-w-40 flex-col rounded-xl border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
				<div className="flex flex-col gap-2 p-4">
					<div className="flex items-baseline gap-1.5">
						<span className="text-muted-foreground/60 text-[10px] font-semibold tracking-wide">MON</span>
						<span className="text-foreground/80 text-lg leading-none font-bold">24</span>
					</div>
					<div className="flex flex-col gap-1.5 pt-0.5">
						<div className="grid grid-cols-7 gap-0.5 px-0.5">
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
							<div className="bg-muted-foreground/20 h-1 rounded-full" />
						</div>
						<div className="grid grid-cols-7 gap-0.5 px-0.5">
							<div className="h-3.5 rounded" />
							<div className="h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
						</div>
						<div className="grid grid-cols-7 gap-0.5 px-0.5">
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-primary/50 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
						</div>
						<div className="grid grid-cols-7 gap-0.5 px-0.5">
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-primary/50 h-3.5 rounded" />
							<div className="bg-primary/50 h-3.5 rounded" />
							<div className="bg-primary/50 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
						</div>
						<div className="grid grid-cols-7 gap-0.5 px-0.5">
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
							<div className="bg-muted-foreground/15 h-3.5 rounded" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
