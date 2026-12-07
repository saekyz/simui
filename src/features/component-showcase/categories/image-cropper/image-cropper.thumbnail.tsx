export function ImageCropperThumbnail() {
	return (
		<div className="flex h-full w-full items-center justify-center">
			<div className="flex w-36 max-w-50 flex-col items-center gap-3">
				<div className="border-muted-foreground/25 bg-muted/15 x relative flex h-20 w-full items-center justify-center rounded-xl border border-dashed">
					<div className="text-muted-foreground/80 bg-background border-input mx-auto flex size-20 items-center justify-center rounded-lg border shadow-sm">
						<svg
							className="lucide lucide-image-icon lucide-image text-muted-foreground/88"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round">
							<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
							<circle cx="9" cy="9" r="2" />
							<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
						</svg>
					</div>
				</div>
				<div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-1">
					<div className="bg-muted-foreground/20 h-1.5 w-full rounded-full" />
					<div className="bg-primary size-3.5 rounded-full" />
					<div className="bg-muted-foreground/20 h-1.5 w-full rounded-full" />
				</div>
			</div>
		</div>
	);
}
