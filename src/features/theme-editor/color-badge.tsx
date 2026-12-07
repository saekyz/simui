export function ColorBadge({ color }: { color: string }) {
	// TODO inject: private readonly themeStorage = inject(ThemeStorageService);
	// TODO inject: private readonly colorService = inject(ColorService);
	const colorType = themeStorage.colorType();
	const formattedColor = colorService.convertColor(color, colorType);
	return (
		<div>
			<div className="border-border flex items-center gap-2 rounded-[12px] border p-[3px] pr-[6px]">
				<div className="rounded-[8px] border p-[3px]">
					<div className="size-6 rounded-[4px]" style={{ backgroundColor: color }} />
				</div>
				<div className="text-foreground text-sm font-medium">{formattedColor}</div>
			</div>
		</div>
	);
}
