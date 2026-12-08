import { useAppearanceStore } from '@core/services/appearance.store';
import type { ThemePreset } from '@shared/types/theme';
export function SelectorColorPreview({ preset }: { preset: ThemePreset | undefined }) {
	const appearanceService = useAppearanceStore();
	const appearance = appearanceService.appearance;
	const currentPreset = (() => {
		if (!appearance) {
			return;
		}
		return preset?.styles[appearance];
	})();
	return (
		<>
			<div className="border-muted-foreground/45 flex h-fit items-center gap-0.5 rounded-[12px] border p-0.5">
				<div className="border-muted-foreground/45 rounded-[8px] border p-0.5">
					<div className="size-3 rounded-[4px]" style={{ backgroundColor: currentPreset?.primary }} />
				</div>
				<div className="border-muted-foreground/45 rounded-[8px] border p-0.5">
					<div className="size-3 rounded-[4px]" style={{ backgroundColor: currentPreset?.secondary }} />
				</div>
				<div className="border-muted-foreground/45 rounded-[8px] border p-0.5">
					<div className="size-3 rounded-[4px]" style={{ backgroundColor: currentPreset?.accent }} />
				</div>
				<div className="border-muted-foreground/45 rounded-[8px] border p-0.5">
					<div className="size-3 rounded-[4px]" style={{ backgroundColor: currentPreset?.border }} />
				</div>
			</div>
		</>
	);
}
