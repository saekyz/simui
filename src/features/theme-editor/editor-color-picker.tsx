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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemeStyleProps } from '@shared/types/theme';
import { getLabelForColor } from '@shared/utils/color-label.utils';
import { memo, useEffect, useId, useRef, useState } from 'react';

export const EditorColorPicker = memo(function EditorColorPicker({
	id,
	colorChange,
	colorKey = null,
	highlightedColorKey = null,
	currentColorStyles = null,
}: {
	id?: string;
	colorChange?: (value: string) => void;
	colorKey?: keyof ThemeStyleProps | null;
	highlightedColorKey?: keyof ThemeStyleProps | null;
	currentColorStyles?: ThemeStyleProps | null;
}) {
	const inputId = `editor-color-picker-${useId()}`;
	const pickerFormat = useThemeStorageStore((s) => s.colorType);
	const setColorType = useThemeStorageStore((s) => s.setColorType);
	const isHighlighted = colorKey === highlightedColorKey;
	const color = colorKey && currentColorStyles ? currentColorStyles[colorKey] : null;
	const label = getLabelForColor(colorKey ?? undefined);

	const [pickerValue, setPickerValue] = useState(color ?? '#000000');
	const [inputValue, setInputValue] = useState(color ?? '#000000');
	const [invalidText, setInvalidText] = useState(false);
	const [prevColor, setPrevColor] = useState(color);
	if (prevColor !== color) {
		// Follow external color changes (Angular linkedSignal + effect).
		setPrevColor(color);
		setPickerValue(color ?? '#000000');
		setInputValue(color ?? '#000000');
		setInvalidText(false);
	}

	const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const lastEmittedRef = useRef<string | undefined>(undefined);
	const latest = useRef({ color, colorChange });
	latest.current = { color, colorChange };
	useEffect(() => () => clearTimeout(timerRef.current), []);

	function matchesCurrentColor(value: NonNullable<ReturnType<typeof parseColor>>): boolean {
		const current = parseColor(latest.current.color ?? '');
		return current ? formatColor(value, 'hex') === formatColor(current, 'hex') : false;
	}

	/** Debounced commit of a typed/picked value (debounceTime(100) + distinctUntilChanged). */
	function scheduleCommit(value: string): void {
		clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			if (value === lastEmittedRef.current) return;
			lastEmittedRef.current = value;
			const parsed = parseColor(value);
			setInvalidText(!parsed);
			if (!parsed) return;
			setPickerValue(value);
			if (!matchesCurrentColor(parsed)) latest.current.colorChange?.(value);
		}, 100);
	}

	function onInputChange(value: string): void {
		setInputValue(value);
		scheduleCommit(value);
	}

	function onPickerValueChange(value: string): void {
		if (value === pickerValue) return;
		setPickerValue(value);
		setInvalidText(false);
		setInputValue(value);
		const parsed = parseColor(value);
		if (parsed && matchesCurrentColor(parsed)) return;
		scheduleCommit(value);
	}

	function onPickerFormatChange(format: ColorPickerFormat): void {
		if (format === pickerFormat) return;
		setColorType(format);
	}
	return (
		<div id={id} data-slot="editor-color-picker" className={cn(isHighlighted && 'ring-primary rounded-md ring-2')}>
			<div className="flex w-full flex-col items-start gap-2 p-1.5">
				<Label className="text-xs font-medium" htmlFor={inputId}>
					{label}
				</Label>
				<div className="flex w-full items-center gap-2">
					<Popover>
						{/* Block wrapper mirrors the Angular <hlm-popover> host (inline-flex trigger on a line box). */}
						<div>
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
						</div>
						<PopoverContent
							unstyled
							sideOffset={8}
							collisionPadding={8}
							align="start"
							className="max-h-(--radix-popover-content-available-height) w-auto max-w-[calc(100vw-1rem)] overflow-y-auto bg-transparent p-0 shadow-none ring-0">
							<ColorPicker
								value={pickerValue}
								format={pickerFormat}
								onValueChange={onPickerValueChange}
								onFormatChange={onPickerFormatChange}>
								<ColorArea />
								<ColorAdjustmentControls />
								<ColorValueEditor />
								<ColorPresets />
							</ColorPicker>
						</PopoverContent>
					</Popover>
					<Input
						className="h-8"
						type="text"
						id={inputId}
						value={inputValue}
						onChange={(event) => onInputChange(event.target.value)}
						aria-invalid={invalidText}
					/>
				</div>
			</div>
		</div>
	);
});
