export function PaginationThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex flex-1 items-center gap-4">
				<div className="text-card-foreground relative flex w-fit max-w-72 flex-col rounded-lg border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 [--radius-lg:12px] not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
					<div className="flex flex-1 items-center gap-2 p-2">
						<svg
							className="lucide lucide-chevron-left text-muted-foreground/88 size-4"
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
					</div>
				</div>
				<div className="flex flex-1 gap-2">
					<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
					<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
					<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
				</div>
				<div className="text-card-foreground relative flex w-fit max-w-72 flex-col rounded-lg border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 [--radius-lg:12px] not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
					<div className="flex flex-1 items-center gap-2 p-2">
						<svg
							className="lucide lucide-chevron-right text-muted-foreground/88 size-4"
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
				</div>
			</div>
		</div>
	);
}
