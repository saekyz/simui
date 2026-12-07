export function CardThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="text-card-foreground relative flex w-full max-w-36 flex-col rounded-2xl border bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] shadow-md/5 [--radius-2xl:14px] not-dark:bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]">
				<div className="flex flex-1 flex-col gap-4 p-4">
					<div className="flex flex-col gap-2">
						<div className="bg-muted-foreground/40 h-1.5 w-[60%] rounded-full" />
						<div className="bg-muted-foreground/20 h-1.5 w-[90%] rounded-full" />
					</div>
					<div className="flex flex-col gap-2">
						<div className="bg-muted-foreground/8 h-4 rounded-sm" />
						<div className="bg-muted-foreground/8 h-4 rounded-sm" />
						<div className="bg-primary h-4 w-full rounded-sm" />
					</div>
				</div>
			</div>
		</div>
	);
}
