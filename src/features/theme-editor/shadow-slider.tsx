import { SimSlider } from '@/components/sim/slider';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useCurrentThemeStyles, useThemeStorageStore } from '@core/services/theme-storage.store';
import { themeService } from '@core/services/theme.service';
import { Settings2Icon, TextCursorInputIcon } from 'lucide-react';
import { useState } from 'react';

const DEBOUNCE_TIME = 1000;

type ShadowKey = 'shadow-opacity' | 'shadow-blur' | 'shadow-spread' | 'shadow-offset-x' | 'shadow-offset-y';

export function ShadowSlider({
	label,
	cssKey,
	min = 0,
	max = 50,
	step = 0.5,
	unit = 'px',
	defaultValue = 0,
}: {
	label: string;
	cssKey: ShadowKey;
	min?: number;
	max?: number;
	step?: number;
	unit?: string;
	defaultValue?: number;
}) {
	const styles = useCurrentThemeStyles();
	const changeColorForBothModes = useThemeStorageStore((s) => s.changeColorForBothModes);
	const [mode, setMode] = useState<'slider' | 'input'>('slider');
	const raw = styles?.[cssKey];
	const current = raw ? Number.parseFloat(raw.replaceAll(/[^-\d.]/g, '')) || defaultValue : defaultValue;
	const [value, setValue] = useState<number[]>([current]);
	const [prev, setPrev] = useState(current);
	if (prev !== current) {
		setPrev(current);
		setValue([current]);
	}

	const format = (next: number) => (unit ? `${next}${unit}` : `${next}`);
	const commit = useDebouncedCallback((next: number) => changeColorForBothModes(cssKey, format(next)), DEBOUNCE_TIME);

	function onValueChange(next: number): void {
		if (Number.isNaN(next)) return;
		const clamped = Math.min(Math.max(next, min), max);
		setValue([clamped]);
		const formatted = format(clamped);
		// Apply the individual shadow property, then rebuild all shadow variants.
		themeService.applyShadow(cssKey, formatted);
		if (styles) themeService.applyShadowVariables({ ...styles, [cssKey]: formatted });
		commit(clamped);
	}

	return (
		<>
			<div className="flex gap-2">
				{mode === 'input' ? (
					<InputGroup className="rounded-[8px]">
						<InputGroupInput
							type="number"
							aria-label={label + ' value'}
							min={min}
							max={max}
							value={value[0]}
							onChange={(event) => onValueChange(event.target.valueAsNumber)}
						/>
						<InputGroupAddon className="pl-[15px]">
							<InputGroupText>{label}:</InputGroupText>
						</InputGroupAddon>
						<InputGroupAddon align="inline-end">
							<InputGroupText>{unit}</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				) : (
					<SimSlider
						label={label}
						min={min}
						max={max}
						step={step}
						value={value}
						onValueChange={(next) => onValueChange(next[0])}
					/>
				)}
				{mode === 'slider' ? (
					<Button size="icon" onClick={() => setMode('input')}>
						<TextCursorInputIcon className="size-4" />
					</Button>
				) : (
					<Button size="icon" onClick={() => setMode('slider')}>
						<Settings2Icon className="size-4" />
					</Button>
				)}
			</div>
		</>
	);
}
