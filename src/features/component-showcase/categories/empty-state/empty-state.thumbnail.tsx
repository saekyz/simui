export function EmptyStateThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex w-40 flex-col items-center gap-3" aria-hidden="true">
				<div className="bg-card text-muted-foreground flex size-10 items-center justify-center rounded-xl border shadow-xs">
					<svg
						className="size-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true">
						<circle cx="10.5" cy="10.5" r="6.5" />
						<path d="m16 16 4 4" />
					</svg>
				</div>
				<div className="flex flex-col items-center gap-2">
					<div className="bg-muted-foreground/40 h-1.5 w-20 rounded-full" />
					<div className="bg-muted-foreground/20 h-1 w-28 rounded-full" />
				</div>
				<span className="bg-primary flex h-5 w-16 items-center justify-center rounded-md">
					<span className="bg-primary-foreground/70 h-1 w-8 rounded-full" />
				</span>
			</div>
		</div>
	);
}
