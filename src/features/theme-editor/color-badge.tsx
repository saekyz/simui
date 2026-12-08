import { colorService } from '@core/services/color.service';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
export function ColorBadge({ color }: { color: string }) {
	const themeStorage = useThemeStorageStore();

	const colorType = themeStorage.colorType;
	const formattedColor = colorService.convertColor(color, colorType);
	return (
		<>
			<div className="border-border flex items-center gap-2 rounded-[12px] border p-[3px] pr-[6px]">
				<div className="rounded-[8px] border p-[3px]">
					<div className="size-6 rounded-[4px]" style={{ backgroundColor: color }} />
				</div>
				<div className="text-foreground text-sm font-medium">{formattedColor}</div>
			</div>
		</>
	);
}
