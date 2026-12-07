import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';

const DEBOUNCE_TIME = 1000;
const colorSubject$ = new Subject<string>();
const colorInput = new FormControl('', { nonNullable: true });
const colorPicker = new FormControl('', { nonNullable: true });

export function ShadowConfig() {
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly themeService = inject(ThemeService);
	const currentColor = (() => {
		const preset = themeStorageService.currentThemeStyles();
		if (preset?.['shadow-color']) {
			return preset['shadow-color'];
		}
		return '#000000';
	})();
	function setupValueChanges(): void {
		// Sync colorInput -> colorPicker
		colorInput.valueChanges
			.pipe(debounceTime(100), distinctUntilChanged(), takeUntilDestroyed(destroyRef))
			.subscribe((value) => {
				colorPicker.setValue(value, { emitEvent: false });
			});
		// Sync colorPicker -> colorInput
		colorPicker.valueChanges
			.pipe(debounceTime(100), distinctUntilChanged(), takeUntilDestroyed(destroyRef))
			.subscribe((value) => {
				colorInput.setValue(value, { emitEvent: false });
			});
		// Emit changes from either control
		merge(colorInput.valueChanges.pipe(debounceTime(100)), colorPicker.valueChanges.pipe(debounceTime(100)))
			.pipe(distinctUntilChanged(), takeUntilDestroyed(destroyRef))
			.subscribe((value) => {
				themeService.applyShadow('shadow-color', value);
				// Rebuild all shadow variants with updated color
				const currentStyles = themeStorageService.currentThemeStyles();
				if (currentStyles) {
					const updatedStyles = { ...currentStyles, 'shadow-color': value };
					themeService.applyShadowVariables(updatedStyles);
				}
				colorSubject$.next(value);
			});
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			const value = currentColor;
			colorInput.setValue(value, { emitEvent: false });
			colorPicker.setValue(value, { emitEvent: false });
		});
		setupValueChanges();
		colorSubject$.pipe(debounceTime(DEBOUNCE_TIME), takeUntilDestroyed()).subscribe((color) => {
			themeStorageService.changeColorForBothModes('shadow-color' as keyof ThemeStyleProps, color);
		});
	}, []);
	return (
		<div>
			<div className="space-y-6">
				<div className="flex w-full flex-col items-start gap-2">
					<Label className="text-xs font-medium" htmlFor="shadow-color-picker">
						Shadow Color
					</Label>
					<div className="flex w-full items-center gap-2">
						<div
							className="relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded border"
							style={{ backgroundColor: colorPicker.value }}>
							<input
								className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
								id="shadow-color-picker"
								type="color"
							/>
						</div>
						<Input className="h-8" type="text" />
					</div>
				</div>
				<div className="flex flex-col gap-4">
					<sim-shadow-slider
						label="Blur Radius"
						cssKey="shadow-blur"
						unit="px"
						min={0}
						max={50}
						step={0.5}
						defaultValue={[3]}
					/>
					<sim-shadow-slider
						label="Spread"
						cssKey="shadow-spread"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={[0]}
					/>
					<sim-shadow-slider
						label="Opacity"
						cssKey="shadow-opacity"
						unit=""
						min={0}
						max={1}
						step={0.1}
						defaultValue={[0.1]}
					/>
					<sim-shadow-slider
						label="Offset X"
						cssKey="shadow-offset-x"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={[0]}
					/>
					<sim-shadow-slider
						label="Offset Y"
						cssKey="shadow-offset-y"
						unit="px"
						min={-50}
						max={50}
						step={0.5}
						defaultValue={[1]}
					/>
				</div>
			</div>
		</div>
	);
}
