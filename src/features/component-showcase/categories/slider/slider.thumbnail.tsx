export function SliderThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex w-full max-w-50 items-center gap-1">
				<div className="bg-muted-foreground/20 h-1.5 w-[35%] rounded-full bg-linear-to-b from-(--btn-from) to-(--btn-to)" />
				<div className="bg-primary size-4 rounded-full bg-linear-to-b from-(--btn-from) to-(--btn-to)" />
				<div className="bg-muted-foreground/20 h-1.5 flex-1 rounded-full" />
			</div>
		</div>
	);
}
