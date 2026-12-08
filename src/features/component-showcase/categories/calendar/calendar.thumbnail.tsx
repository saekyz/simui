export function CalendarThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="text-card-foreground relative flex w-full max-w-36 flex-col rounded-2xl border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 [--radius-2xl:14px] not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
				<div className="flex flex-1 flex-col gap-4 p-4">
					<div className="flex items-center gap-2">
						<svg
							className="text-muted-foreground/88 size-4"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true">
							<path d="m15 18-6-6 6-6" />
						</svg>
						<div className="bg-muted-foreground/20 h-1.5 w-[60%] rounded-full" />
						<svg
							className="text-muted-foreground/88 size-4"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true">
							<path d="m9 18 6-6-6-6" />
						</svg>
					</div>
					<div className="flex items-center gap-2">
						<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="h-1.5 flex-1 rounded-full bg-transparent" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
					</div>
					<div className="flex items-center gap-2">
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="h-1.5 flex-1 rounded-full bg-transparent" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
					</div>
					<div className="flex items-center gap-2">
						<div className="h-1.5 flex-1 rounded-full bg-transparent" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="bg-primary h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="h-1.5 flex-1 rounded-full bg-transparent" />
					</div>
					<div className="flex items-center gap-2">
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/40 h-1.5 flex-1 rounded-full" />
						<div className="h-1.5 flex-1 rounded-full bg-transparent" />
						<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
						<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
					</div>
				</div>
			</div>
		</div>
	);
}
