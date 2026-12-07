import { SimSlider } from '@/components/sim/slider';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import { Settings2Icon, TextCursorInputIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const DEBOUNCE_TIME = 1000;
const radiusSubject$ = new Subject<number>();
const defaultRadius = 1;
const min = 0;
const max = 5;

export function RadiusSlider() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly themeService = inject(ThemeService);
	const [mode, setMode] = useState<'slider' | 'input'>('slider');
	const [value, setValue] = useState<number[]>([currentRadius]);
	const currentRadius = (() => {
		const preset = themeStorageService.currentThemeStyles();
		return preset?.radius ? Number.parseFloat(preset.radius.replace('rem', '')) : defaultRadius;
	})();
	function onRadiusChange(radius: number): void {
		try {
			const clampedRadius = Math.min(Math.max(radius, min), max);
			setValue([clampedRadius]);
			themeService.applyRadius(`${clampedRadius}rem`);
			radiusSubject$.next(clampedRadius);
		} catch (error) {
			console.error('Failed to update radius:', error);
		}
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			setValue([currentRadius]);
		});
		radiusSubject$.pipe(debounceTime(DEBOUNCE_TIME), takeUntilDestroyed()).subscribe((radius) => {
			themeStorageService.changeColorForBothModes('radius', `${radius}rem`);
		});
	}, []);
	return (
		<div>
			<div className="flex gap-2">
				{mode === 'input' ? (
					<InputGroup className={cn('rounded-[8px]', mode === 'slider' && 'hidden')}>
						<InputGroupInput
							aria-label="Radius value in rem"
							type="number"
							min={min}
							max={max}
							ngModel={value}
							onChange={(e) => {
								const event = e.target.value;
								onRadiusChange(event);
							}}
						/>
						<InputGroupAddon className="pl-[15px]">
							<InputGroupText>Radius:</InputGroupText>
						</InputGroupAddon>
						<InputGroupAddon align="inline-end">
							<InputGroupText>rem</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				) : (
					<SimSlider
						className={cn(mode === 'input' && 'hidden')}
						label="Radius"
						min={min}
						max={max}
						step={0.01}
						ngModel={value}
						onChange={(e) => {
							const event = e.target.value;
							onRadiusChange(event);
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
