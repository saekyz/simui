import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShadowSlider } from '@/features/theme-editor/shadow-slider';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useCurrentThemeStyles, useThemeStorageStore } from '@core/services/theme-storage.store';
import { themeService } from '@core/services/theme.service';
import type { ThemeStyleProps } from '@shared/types/theme';
import { useRef, useState } from 'react';

const DEBOUNCE_TIME = 1000;

export function ShadowConfig() {
	const styles = useCurrentThemeStyles();
	const changeColorForBothModes = useThemeStorageStore((s) => s.changeColorForBothModes);
	const currentColor = styles?.['shadow-color'] || '#000000';
	const [color, setColor] = useState(currentColor);
	const [prevColor, setPrevColor] = useState(currentColor);
	if (prevColor !== currentColor) {
		setPrevColor(currentColor);
		setColor(currentColor);
	}

	const commit = useDebouncedCallback(
		(value: string) => changeColorForBothModes('shadow-color' as keyof ThemeStyleProps, value),
		DEBOUNCE_TIME,
	);
	const lastApplied = useRef<string | undefined>(undefined);
	const apply = useDebouncedCallback((value: string) => {
		if (value === lastApplied.current) return;
		lastApplied.current = value;
		themeService.applyShadow('shadow-color', value);
		// Rebuild all shadow variants with updated color
		if (styles) themeService.applyShadowVariables({ ...styles, 'shadow-color': value });
		commit(value);
	}, 100);

	function onColorChange(value: string): void {
		setColor(value);
		apply(value);
	}
	return (
		<>
			<div className="space-y-6">
				<div className="flex w-full flex-col items-start gap-2">
					<Label className="text-xs font-medium" htmlFor="shadow-color-picker">
						Shadow Color
					</Label>
					<div className="flex w-full items-center gap-2">
						<div
							className="relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded border"
							style={{ backgroundColor: color }}>
							<input
								className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
								id="shadow-color-picker"
								type="color"
								value={color}
								onChange={(event) => onColorChange(event.target.value)}
							/>
						</div>
						<Input className="h-8" type="text" value={color} onChange={(event) => onColorChange(event.target.value)} />
					</div>
				</div>
				<div className="flex flex-col gap-4">
					<ShadowSlider
						label="Blur Radius"
						cssKey="shadow-blur"
						unit="px"
						min={0}
						max={50}
						step={0.5}
						defaultValue={3}
					/>
					<ShadowSlider
						label="Spread"
						cssKey="shadow-spread"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={0}
					/>
					<ShadowSlider label="Opacity" cssKey="shadow-opacity" unit="" min={0} max={1} step={0.1} defaultValue={0.1} />
					<ShadowSlider
						label="Offset X"
						cssKey="shadow-offset-x"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={0}
					/>
					<ShadowSlider
						label="Offset Y"
						cssKey="shadow-offset-y"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={1}
					/>
				</div>
			</div>
		</>
	);
}
