import {
	ColorAdjustmentControls,
	ColorArea,
	ColorPicker,
	ColorPresets,
	ColorValueEditor,
	formatColor,
	parseColor,
	type ColorPickerFormat,
} from '@/components/sim/color-picker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger } from '@/components/ui/popover';
import { useEffect, useState } from 'react';

const nextId = 0;
const inputId = `editor-color-picker-${EditorColorPicker.nextId++}`;
const colorInput = new FormControl('', { nonNullable: true });

export function EditorColorPicker({
	colorChange,
	colorKey = null,
	highlightedColorKey = null,
	currentColorStyles = null,
}: {
	colorChange?: (value: string) => void;
	colorKey?: keyof ThemeStyleProps | null;
	highlightedColorKey?: keyof ThemeStyleProps | null;
	currentColorStyles?: ThemeStyleProps | null;
}) {
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	// TODO inject: private readonly themeStorage = inject(ThemeStorageService);
	const [pickerValue, setPickerValue] = useState(() => color ?? '#000000');
	const [pickerFormat, setPickerFormat] = useState<ColorPickerFormat>(() => themeStorage.colorType());
	const [invalidText, setInvalidText] = useState(false);
	const isHighlighted = colorKey === highlightedColorKey;
	const color = (() => {
		const key = colorKey;
		const styles = currentColorStyles;
		return key && styles ? styles[key] : null;
	})();
	const label = getLabelForColor(colorKey ?? undefined);
	function onPickerValueChange(value: string): void {
		if (value === pickerValue) return;
		setPickerValue(value);
		setInvalidText(false);
		const parsed = parseColor(value);
		if (parsed && matchesCurrentColor(parsed)) {
			colorInput.setValue(value, { emitEvent: false });
			return;
		}
		colorInput.setValue(value);
	}
	function onPickerFormatChange(format: ColorPickerFormat): void {
		if (format === pickerFormat) return;
		setPickerFormat(format);
		themeStorage.setColorType(format);
	}
	function matchesCurrentColor(value: NonNullable<ReturnType<typeof parseColor>>): boolean {
		const current = parseColor(color ?? '');
		return current ? formatColor(value, 'hex') === formatColor(current, 'hex') : false;
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			colorInput.setValue(color ?? '#000000', { emitEvent: false });
			setInvalidText(false);
		});

		colorInput.valueChanges
			.pipe(debounceTime(100), distinctUntilChanged(), takeUntilDestroyed(destroyRef))
			.subscribe((value) => {
				const parsed = parseColor(value);
				setInvalidText(!parsed);
				if (!parsed) return;
				setPickerValue(value);
				if (!matchesCurrentColor(parsed)) colorChange?.(value);
			});
	}, []);
	return (
		<div>
			<div className="flex w-full flex-col items-start gap-2 p-1.5">
				<Label className="text-xs font-medium" htmlFor={inputId}>
					{label}
				</Label>
				<div className="flex w-full items-center gap-2">
					<Popover>
						<PopoverTrigger asChild>
							<Button
								className="size-8 shrink-0 p-0.5"
								type="button"
								variant="outline"
								size="icon-sm"
								aria-label={'Edit ' + label + ' color'}>
								<span className="size-full rounded-sm border" style={{ background: pickerValue }} />
							</Button>
						</PopoverTrigger>
						<div className="max-h-[calc(100dvh-1rem)] w-auto max-w-[calc(100vw-1rem)] overflow-y-auto bg-transparent p-0 shadow-none ring-0">
							<ColorPicker
								value={pickerValue}
								format={pickerFormat}
								onValueChange={(event) => onPickerValueChange(event)}
								onFormatChange={(event) => onPickerFormatChange(event)}>
								<ColorArea />
								<ColorAdjustmentControls />
								<ColorValueEditor />
								<ColorPresets />
							</ColorPicker>
						</div>
					</Popover>
					<Input className="h-8" type="text" id={inputId} aria-invalid={invalidText} />
				</div>
			</div>
		</div>
	);
}
