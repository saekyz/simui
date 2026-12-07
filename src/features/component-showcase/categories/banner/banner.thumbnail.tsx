export function BannerThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="text-card-foreground relative flex h-35 w-full max-w-50 flex-col rounded-lg border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
				<div className="flex items-center gap-1.5 border-b px-3 py-2">
					<span className="size-2 rounded-full bg-[#ff5f57]" />
					<span className="size-2 rounded-full bg-[#febc2e]" />
					<span className="size-2 rounded-full bg-[#28c840]" />
					<div className="bg-muted-foreground/20 mx-auto h-1.5 w-16 rounded-full" />
				</div>
				<div className="flex flex-1 flex-col gap-2 p-3">
					<div className="text-card-foreground relative flex w-full max-w-72 flex-col rounded-md border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
						<div className="flex flex-1 items-center justify-between gap-2 p-1">
							<div className="bg-muted-foreground/80 size-3 rounded-xs" />
							<div className="bg-muted-foreground/20 h-1.5 w-[70%] rounded-full" />
							<svg
								className="lucide lucide-x-icon lucide-x text-muted-foreground/88 size-4"
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round">
								<path d="M18 6 6 18" />
								<path d="m6 6 12 12" />
							</svg>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
