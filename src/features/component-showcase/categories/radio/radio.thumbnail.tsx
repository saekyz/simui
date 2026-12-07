export function RadioThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex max-w-28 flex-1 flex-col gap-3">
				<div className="flex items-center gap-2">
					<div className="bg-muted-foreground/20 size-4 shrink-0 rounded-full" />
					<div className="bg-muted-foreground/20 h-1.5 w-full rounded-full" />
				</div>
				<div className="flex items-center gap-2">
					<div className="bg-primary size-4 shrink-0 rounded-full bg-linear-to-b from-(--btn-from) to-(--btn-to)" />
					<div className="bg-muted-foreground/20 h-1.5 w-full rounded-full" />
				</div>
			</div>
		</div>
	);
}
