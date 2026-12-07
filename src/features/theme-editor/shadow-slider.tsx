import { SimSlider } from '@/components/sim/slider';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import { Settings2Icon, TextCursorInputIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const DEBOUNCE_TIME = 1000;

type ShadowKey = 'shadow-opacity' | 'shadow-blur' | 'shadow-spread' | 'shadow-offset-x' | 'shadow-offset-y';
const valueSubject$ = new Subject<number>();

export function ShadowSlider({
	label,
	cssKey,
	min = 0,
	max = 50,
	step = 0.5,
	unit = 'px',
	defaultValue = [0],
}: {
	label: string;
	cssKey: ShadowKey;
	min?: number;
	max?: number;
	step?: number;
	unit?: string;
	defaultValue?: number[];
}) {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly themeService = inject(ThemeService);
	const [mode, setMode] = useState<'slider' | 'input'>('slider');
	const [value, setValue] = useState<number[]>([0]);
	const currentValue = (() => {
		const preset = themeStorageService.currentThemeStyles();
		const key = cssKey;
		if (preset?.[key]) {
			const rawValue = preset[key];
			// Parse numeric value, removing unit if present
			return [Number.parseFloat(rawValue.replaceAll(/[^-\d.]/g, '')) || defaultValue[0]];
		}
		return defaultValue;
	})();
	function onValueChange(newValue: number): void {
		try {
			const clampedValue = Math.min(Math.max(newValue, min), max);
			setValue([clampedValue]);
			const key = cssKey;
			const unit = unit;
			const formattedValue = unit ? `${clampedValue}${unit}` : `${clampedValue}`;
			// Apply the individual shadow property
			themeService.applyShadow(key, formattedValue);
			// Rebuild all shadow variants with updated styles
			const currentStyles = themeStorageService.currentThemeStyles();
			if (currentStyles) {
				const updatedStyles = { ...currentStyles, [key]: formattedValue };
				themeService.applyShadowVariables(updatedStyles);
			}
			valueSubject$.next(clampedValue);
		} catch (error) {
			console.error('Failed to update shadow value:', error);
		}
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			setValue(currentValue);
		});
		valueSubject$.pipe(debounceTime(DEBOUNCE_TIME), takeUntilDestroyed()).subscribe((newValue) => {
			const key = cssKey;
			const unit = unit;
			const formattedValue = unit ? `${newValue}${unit}` : `${newValue}`;
			themeStorageService.changeColorForBothModes(key as keyof ThemeStyleProps, formattedValue);
		});
	}, []);
	return (
		<div>
			<div className="flex gap-2">
				{mode === 'input' ? (
					<InputGroup className={cn('rounded-[8px]', mode === 'slider' && 'hidden')}>
						<InputGroupInput
							type="number"
							aria-label={label + ' value'}
							min={min}
							max={max}
							ngModel={value}
							onChange={(e) => {
								const event = e.target.value;
								onValueChange(event);
							}}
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
						className={cn(mode === 'input' && 'hidden')}
						label={label}
						min={min}
						max={max}
						step={step}
						ngModel={value}
						onChange={(e) => {
							const event = e.target.value;
							onValueChange(event);
						}}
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
