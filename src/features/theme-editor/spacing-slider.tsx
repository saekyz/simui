import { SimSlider } from '@/components/sim/slider';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import { Settings2Icon, TextCursorInputIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const DEBOUNCE_TIME = 1000;
const spacingSubject$ = new Subject<number>();
const defaultSpacing = 1;
const min = 0.1;
const max = 0.35;

export function SpacingSlider() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly themeService = inject(ThemeService);
	const [mode, setMode] = useState<'slider' | 'input'>('slider');
	const [value, setValue] = useState<number[]>([currentSpacing]);
	const currentSpacing = (() => {
		const preset = themeStorageService.currentThemeStyles();
		return preset?.spacing ? Number.parseFloat(preset.spacing.replace('rem', '')) : defaultSpacing;
	})();
	function onSpacingChange(spacing: number): void {
		try {
			const clampedSpacing = Math.min(Math.max(spacing, min), max);
			setValue([clampedSpacing]);
			themeService.applySpacing(`${clampedSpacing}rem`);
			spacingSubject$.next(clampedSpacing);
		} catch (error) {
			console.error('Failed to update spacing:', error);
		}
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			setValue([currentSpacing]);
		});
		spacingSubject$.pipe(debounceTime(DEBOUNCE_TIME), takeUntilDestroyed()).subscribe((spacing) => {
			themeStorageService.changeColorForBothModes('spacing', `${spacing}rem`);
		});
	}, []);
	return (
		<div>
			<div className="flex gap-2">
				{mode === 'input' ? (
					<InputGroup className={cn('rounded-[8px]', mode === 'slider' && 'hidden')}>
						<InputGroupInput
							aria-label="Spacing value in rem"
							type="number"
							min={min}
							max={max}
							ngModel={value}
							onChange={(e) => {
								const event = e.target.value;
								onSpacingChange(event);
							}}
						/>
						<InputGroupAddon className="pl-[15px]">
							<InputGroupText>Spacing:</InputGroupText>
						</InputGroupAddon>
						<InputGroupAddon align="inline-end">
							<InputGroupText>rem</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				) : (
					<SimSlider
						className={cn(mode === 'input' && 'hidden')}
						label="Spacing"
						min={min}
						max={max}
						step={0.01}
						ngModel={value}
						onChange={(e) => {
							const event = e.target.value;
							onSpacingChange(event);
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
