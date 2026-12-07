export function ColorPickerThumbnail() {
	return (
		<div className="flex size-full items-center justify-center">
			<div className="text-card-foreground relative flex w-full max-w-48 flex-col gap-2.5 rounded-xl border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] p-3 shadow-md/5 not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
				<div className="bg-muted-foreground relative h-16 overflow-hidden rounded-lg border shadow-xs">
					<div className="from-background absolute inset-0 bg-linear-to-r to-transparent" />
					<div className="from-foreground absolute inset-0 bg-linear-to-t to-transparent" />
					<span className="border-background ring-foreground/20 absolute start-[64%] top-[32%] size-3 rounded-full border-2 shadow-sm ring-1" />
				</div>
				<div className="flex items-center gap-2">
					<div className="bg-muted-foreground size-6 rounded-md border shadow-xs" />
					<div className="flex flex-1 flex-col gap-2">
						<div className="from-muted via-muted-foreground/50 to-foreground relative h-1.5 rounded-full bg-linear-to-r">
							<span className="border-background bg-foreground ring-foreground/20 absolute start-[77%] top-1/2 size-2.5 -translate-y-1/2 rounded-full border-2 shadow-sm ring-1" />
						</div>
						<div className="bg-muted relative h-1.5 overflow-visible rounded-full">
							<div className="to-muted-foreground h-full w-[72%] rounded-full bg-linear-to-r from-transparent" />
							<span className="border-background bg-muted-foreground ring-foreground/20 absolute start-[68%] top-1/2 size-2.5 -translate-y-1/2 rounded-full border-2 shadow-sm ring-1" />
						</div>
					</div>
				</div>
				<div className="flex items-center justify-between gap-1.5">
					<span className="bg-foreground size-3.5 rounded-full border" />
					<span className="bg-muted-foreground/85 size-3.5 rounded-full border" />
					<span className="bg-muted-foreground/70 size-3.5 rounded-full border" />
					<span className="bg-muted-foreground/55 ring-foreground/30 border-background size-3.5 rounded-full border-2 ring-1" />
					<span className="bg-muted-foreground/40 size-3.5 rounded-full border" />
					<span className="bg-muted-foreground/25 size-3.5 rounded-full border" />
					<span className="bg-background size-3.5 rounded-full border" />
				</div>
			</div>
		</div>
	);
}
