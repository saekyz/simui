import { SimSlider } from '@/components/sim/slider';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useCurrentThemeStyles, useThemeStorageStore } from '@core/services/theme-storage.store';
import { Settings2Icon, TextCursorInputIcon } from 'lucide-react';
import { useState } from 'react';

const DEBOUNCE_TIME = 1000;

/** Slider/number input for a rem-valued theme token applied to both color modes. */
export function RemSlider({
	tokenKey,
	label,
	min,
	max,
	defaultValue,
	apply,
}: {
	tokenKey: 'radius' | 'spacing';
	label: string;
	min: number;
	max: number;
	defaultValue: number;
	apply: (value: string) => void;
}) {
	const styles = useCurrentThemeStyles();
	const changeColorForBothModes = useThemeStorageStore((s) => s.changeColorForBothModes);
	const [mode, setMode] = useState<'slider' | 'input'>('slider');
	const raw = styles?.[tokenKey];
	const current = raw ? Number.parseFloat(raw.replace('rem', '')) : defaultValue;
	const [value, setValue] = useState<number[]>([current]);
	const [prev, setPrev] = useState(current);
	if (prev !== current) {
		setPrev(current);
		setValue([current]);
	}

	const commit = useDebouncedCallback((next: number) => changeColorForBothModes(tokenKey, `${next}rem`), DEBOUNCE_TIME);

	function onChange(next: number): void {
		if (Number.isNaN(next)) return;
		const clamped = Math.min(Math.max(next, min), max);
		setValue([clamped]);
		apply(`${clamped}rem`);
		commit(clamped);
	}

	return (
		<div data-slot={`${tokenKey}-slider`} className="contents">
			<div className="flex gap-2">
				{mode === 'input' ? (
					<InputGroup className="rounded-[8px]">
						<InputGroupInput
							aria-label={`${label} value in rem`}
							type="number"
							min={min}
							max={max}
							value={value[0]}
							onChange={(event) => onChange(event.target.valueAsNumber)}
						/>
						<InputGroupAddon className="pl-[15px]">
							<InputGroupText>{label}:</InputGroupText>
						</InputGroupAddon>
						<InputGroupAddon align="inline-end">
							<InputGroupText>rem</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				) : (
					<SimSlider
						label={label}
						min={min}
						max={max}
						step={0.01}
						value={value}
						onValueChange={(next) => onChange(next[0])}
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
		</div>
	);
}
