import type { ThemePreset } from '@shared/types/theme';
export function PresetColorPreview({ preset }: { preset: ThemePreset | undefined }) {
	const currentPreset = preset?.styles.light;
	return (
		<>
			<div className="flex flex-col items-center gap-1 rounded-[12px] p-[3px]">
				{!preset ? (
					<span className="text-foreground w-full text-left text-sm font-medium">Unsaved theme</span>
				) : (
					<>
						<span className="text-foreground w-full text-left text-sm font-medium">{preset?.label}</span>
						<div className="flex items-center gap-1 rounded-[12px] border p-[3px]">
							<div className="rounded-[8px] border p-[3px]">
								<div className="size-6 rounded-[4px]" style={{ backgroundColor: currentPreset?.primary }} />
							</div>
							<div className="rounded-[8px] border p-[3px]">
								<div className="size-6 rounded-[4px]" style={{ backgroundColor: currentPreset?.secondary }} />
							</div>
							<div className="rounded-[8px] border p-[3px]">
								<div className="size-6 rounded-[4px]" style={{ backgroundColor: currentPreset?.accent }} />
							</div>
							<div className="rounded-[8px] border p-[3px]">
								<div className="size-6 rounded-[4px]" style={{ backgroundColor: currentPreset?.border }} />
							</div>
						</div>
					</>
				)}
			</div>
		</>
	);
}
