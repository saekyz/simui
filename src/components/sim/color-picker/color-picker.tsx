import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { cn } from '@/lib/utils';
import { PercentIcon, PipetteIcon } from 'lucide-react';
import { Slider as SliderPrimitive } from 'radix-ui';
import * as React from 'react';
import {
	COLOR_PICKER_DEFAULT_PRESETS,
	COLOR_PICKER_KEYBOARD_LARGE_STEP,
	COLOR_PICKER_KEYBOARD_STEP,
} from './constants';
import { COLOR_PICKER_DEFAULT_PALETTE, type ColorPickerPalette } from './palette';
import type { ColorPickerFormat, ColorPickerHsva, ColorPickerPreset } from './type';
import { clamp, clampHsva, colorsEqual, formatColor, parseColor } from './utils';

const DEFAULT_COLOR: ColorPickerHsva = { h: 258, s: 62, v: 85, a: 1 };
const COLOR_FORMATS: readonly ColorPickerFormat[] = ['hex', 'rgb', 'hsl', 'oklch'];

interface ColorPickerContextValue {
	format: ColorPickerFormat;
	setFormat(format: ColorPickerFormat): void;
	presets: readonly ColorPickerPreset[];
	setPresets(presets: readonly ColorPickerPreset[]): void;
	state: ColorPickerHsva;
	draft: string;
	setDraft(draft: string): void;
	invalidDraft: boolean;
	commit(color: ColorPickerHsva, format?: ColorPickerFormat): void;
}

const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(null);

export function useColorPicker(): ColorPickerContextValue {
	const ctx = React.useContext(ColorPickerContext);
	if (!ctx) throw new Error('Color picker parts must be rendered inside <ColorPicker>.');
	return ctx;
}

/** Controlled-or-uncontrolled value helper. */
function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
	const [internal, setInternal] = React.useState(defaultValue);
	const current = value !== undefined ? value : internal;
	const set = React.useCallback(
		(next: T) => {
			setInternal(next);
			onChange?.(next);
		},
		[onChange],
	);
	return [current, set] as const;
}

export type ColorPickerProps = Omit<React.ComponentProps<'div'>, 'defaultValue'> & {
	/** The last valid color value, formatted according to `format` after an interaction. */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** The format used when the picker emits a new value. */
	format?: ColorPickerFormat;
	defaultFormat?: ColorPickerFormat;
	onFormatChange?: (format: ColorPickerFormat) => void;
	/** Preset CSS colors available to `ColorPresets`. */
	presets?: readonly ColorPickerPreset[];
	defaultPresets?: readonly ColorPickerPreset[];
	onPresetsChange?: (presets: readonly ColorPickerPreset[]) => void;
};

/** Composable color picker root. Shares its color state with the parts rendered inside it. */
export function ColorPicker({
	value: valueProp,
	defaultValue = '#7f56d9',
	onValueChange,
	format: formatProp,
	defaultFormat = 'hex',
	onFormatChange,
	presets: presetsProp,
	defaultPresets = COLOR_PICKER_DEFAULT_PRESETS,
	onPresetsChange,
	className,
	children,
	...props
}: ColorPickerProps) {
	const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
	const [format, setFormat] = useControllable(formatProp, defaultFormat, onFormatChange);
	const [presets, setPresets] = useControllable(presetsProp, defaultPresets, onPresetsChange);

	const lastCommitted = React.useRef<string | null>(null);
	const [state, setState] = React.useState<ColorPickerHsva>(() => parseColor(value, DEFAULT_COLOR.h) ?? DEFAULT_COLOR);
	const [draft, setDraft] = React.useState(() => {
		const parsed = parseColor(value, state.h);
		return parsed ? formatColor(parsed, format) : value;
	});

	// Re-sync the shared state when the value is changed from outside.
	const [prevValue, setPrevValue] = React.useState(value);
	const [prevFormat, setPrevFormat] = React.useState(format);
	if (prevValue !== value || prevFormat !== format) {
		setPrevValue(value);
		setPrevFormat(format);
		let nextState = state;
		if (prevValue !== value && value !== lastCommitted.current) {
			nextState = parseColor(value, state.h) ?? state;
			setState(nextState);
		}
		const parsed = parseColor(value, nextState.h);
		setDraft(parsed ? formatColor(parsed, format) : value);
	}

	const invalidDraft = parseColor(draft, state.h) === null;

	const commit = React.useCallback(
		(color: ColorPickerHsva, formatOverride?: ColorPickerFormat) => {
			const next = clampHsva(color);
			setState(next);
			const formatted = formatColor(next, formatOverride ?? format);
			lastCommitted.current = formatted;
			setValue(formatted);
			setDraft(formatted);
		},
		[format, setValue],
	);

	const ctx: ColorPickerContextValue = {
		format,
		setFormat,
		presets,
		setPresets,
		state,
		draft,
		setDraft,
		invalidDraft,
		commit,
	};

	return (
		<ColorPickerContext.Provider value={ctx}>
			<div
				data-slot="color-picker"
				className={cn(
					'bg-popover text-popover-foreground border-border flex w-80 flex-col gap-2 rounded-2xl border p-3 shadow-sm',
					className,
				)}
				{...props}>
				{children}
			</div>
		</ColorPickerContext.Provider>
	);
}

/** Saturation/brightness area. */
export function ColorArea({ className, ...props }: React.ComponentProps<'div'>) {
	const picker = useColorPicker();
	const activePointer = React.useRef<number | null>(null);
	const { h, s, v } = picker.state;

	const updateFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		picker.commit({
			...picker.state,
			s: ((event.clientX - rect.left) / rect.width) * 100,
			v: 100 - ((event.clientY - rect.top) / rect.height) * 100,
		});
	};

	return (
		<div
			data-slot="color-area"
			role="slider"
			tabIndex={0}
			aria-label="Saturation and brightness"
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={Math.round(s)}
			aria-valuetext={`${Math.round(s)}% saturation, ${Math.round(v)}% brightness`}
			className={cn(
				'ring-ring relative block aspect-square w-full touch-none rounded-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none',
				className,
			)}
			onPointerDown={(event) => {
				if (activePointer.current !== null) return;
				activePointer.current = event.pointerId;
				event.currentTarget.setPointerCapture?.(event.pointerId);
				updateFromPointer(event);
			}}
			onPointerMove={(event) => {
				if (event.pointerId === activePointer.current) updateFromPointer(event);
			}}
			onPointerUp={(event) => {
				if (event.pointerId !== activePointer.current) return;
				if (event.currentTarget.hasPointerCapture?.(event.pointerId))
					event.currentTarget.releasePointerCapture(event.pointerId);
				activePointer.current = null;
			}}
			onPointerCancel={() => (activePointer.current = null)}
			onLostPointerCapture={(event) => {
				if (event.pointerId === activePointer.current) activePointer.current = null;
			}}
			onKeyDown={(event) => {
				const step = event.shiftKey ? COLOR_PICKER_KEYBOARD_LARGE_STEP : COLOR_PICKER_KEYBOARD_STEP;
				let { s: ns, v: nv } = picker.state;
				switch (event.key) {
					case 'ArrowLeft':
						ns -= step;
						break;
					case 'ArrowRight':
						ns += step;
						break;
					case 'ArrowDown':
						nv -= step;
						break;
					case 'ArrowUp':
						nv += step;
						break;
					default:
						return;
				}
				event.preventDefault();
				picker.commit({ ...picker.state, s: ns, v: nv });
			}}
			{...props}>
			<div
				className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
				style={{
					background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${Math.round(h)} 100% 50%)`,
				}}
			/>
			<span
				className="ring-ring pointer-events-none absolute z-5 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm ring-1 motion-reduce:transition-none"
				style={{ left: `${s}%`, top: `${100 - v}%`, backgroundColor: formatColor({ ...picker.state, a: 1 }, 'rgb') }}
			/>
		</div>
	);
}

export type ColorPaletteProps = React.ComponentProps<'div'> & {
	/** Palette rows to render. All rows should contain the same number of colors. */
	colors?: ColorPickerPalette;
};

/** Grid of fixed color swatches. */
export function ColorPalette({
	colors = COLOR_PICKER_DEFAULT_PALETTE,
	className,
	style,
	'aria-label': ariaLabel = 'Color palette',
	...props
}: ColorPaletteProps) {
	const picker = useColorPicker();
	const columnCount = colors[0]?.length ?? 0;
	const current = picker.state;
	const selectedIndex = colors.flat().findIndex((color) => {
		const parsed = parseColor(color, current.h);
		return parsed ? colorsEqual({ ...parsed, a: current.a }, current, 0.5) : false;
	});
	const select = (color: string) => {
		const parsed = parseColor(color, picker.state.h);
		if (parsed) picker.commit({ ...parsed, a: picker.state.a });
	};

	const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, rowIndex: number, columnIndex: number) => {
		const rows = colors.length;
		let nextRow = rowIndex;
		let nextColumn = columnIndex;
		switch (event.key) {
			case 'ArrowLeft':
				nextColumn = Math.max(0, columnIndex - 1);
				break;
			case 'ArrowRight':
				nextColumn = Math.min(columnCount - 1, columnIndex + 1);
				break;
			case 'ArrowUp':
				nextRow = Math.max(0, rowIndex - 1);
				break;
			case 'ArrowDown':
				nextRow = Math.min(rows - 1, rowIndex + 1);
				break;
			case 'Home':
				nextRow = event.ctrlKey ? 0 : rowIndex;
				nextColumn = 0;
				break;
			case 'End':
				nextRow = event.ctrlKey ? rows - 1 : rowIndex;
				nextColumn = columnCount - 1;
				break;
			default:
				return;
		}
		event.preventDefault();
		const color = colors[nextRow]?.[nextColumn];
		if (!color) return;
		select(color);
		const swatches = event.currentTarget
			.closest('[data-slot="color-palette"]')
			?.querySelectorAll<HTMLElement>('[data-slot="color-palette-swatch"]');
		swatches?.[nextRow * columnCount + nextColumn]?.focus();
	};

	return (
		<div
			data-slot="color-palette"
			role="grid"
			aria-label={ariaLabel}
			aria-rowcount={colors.length}
			aria-colcount={columnCount}
			style={
				{
					'--palette-columns': columnCount,
					'--palette-rows': colors.length,
					aspectRatio: `${columnCount} / ${colors.length}`,
					...style,
				} as React.CSSProperties
			}
			className={cn(
				'border-border grid w-full grid-rows-[repeat(var(--palette-rows),minmax(0,1fr))] overflow-hidden rounded-lg border',
				className,
			)}
			{...props}>
			{colors.map((row, rowIndex) => (
				<div key={rowIndex} role="row" className="grid grid-cols-[repeat(var(--palette-columns),minmax(0,1fr))]">
					{row.map((color, columnIndex) => {
						const index = rowIndex * columnCount + columnIndex;
						return (
							<button
								key={columnIndex}
								type="button"
								role="gridcell"
								data-slot="color-palette-swatch"
								className="ring-ring relative min-w-0 cursor-pointer outline-none after:pointer-events-none after:absolute after:inset-0 after:border-[3px] after:border-transparent focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset aria-selected:after:border-white"
								style={{ backgroundColor: color }}
								aria-label={`Select ${color}`}
								aria-selected={index === selectedIndex}
								aria-rowindex={rowIndex + 1}
								aria-colindex={columnIndex + 1}
								tabIndex={index === Math.max(selectedIndex, 0) ? 0 : -1}
								onClick={() => select(color)}
								onKeyDown={(event) => onKeyDown(event, rowIndex, columnIndex)}
							/>
						);
					})}
				</div>
			))}
		</div>
	);
}

export type ColorPresetsProps = React.ComponentProps<'div'> & {
	/** The heading displayed above the preset swatches. */
	label?: string;
	/** Whether to show a decorative collection chevron beside the heading. */
	showLabelChevron?: boolean;
};

/** Preset swatches with an "Add" action that saves the current color. */
export function ColorPresets({ label = 'Presets', showLabelChevron = false, className, ...props }: ColorPresetsProps) {
	const picker = useColorPicker();
	const select = (preset: string) => {
		const parsed = parseColor(preset, picker.state.h);
		if (parsed) picker.commit({ ...parsed, a: picker.state.a });
	};
	const addCurrentColor = () => {
		const currentColor = picker.state;
		const alreadySaved = picker.presets.some((preset) => {
			const parsed = parseColor(preset, currentColor.h);
			return parsed ? colorsEqual(parsed, currentColor, 0.5) : false;
		});
		if (!alreadySaved) picker.setPresets([...picker.presets, formatColor(currentColor, 'hex')]);
	};
	const isSelected = (preset: string) => {
		const parsed = parseColor(preset, picker.state.h);
		return parsed ? colorsEqual({ ...parsed, a: picker.state.a }, picker.state, 0.5) : false;
	};

	return (
		<div data-slot="color-presets" className={cn('grid gap-2', className)} {...props}>
			<div className="flex items-center justify-between gap-2">
				<span className="text-muted-foreground flex items-center gap-1 text-xs font-medium">
					{label}
					{showLabelChevron && (
						<span aria-hidden="true" className="size-1.5 -translate-y-px rotate-45 border-e border-b" />
					)}
				</span>
				<Button variant="ghost" size="xs" aria-label="Add current color to presets" onClick={addCurrentColor}>
					<span aria-hidden="true">+</span>
					Add
				</Button>
			</div>
			<div className="flex flex-wrap gap-2">
				{picker.presets.map((preset, index) => (
					<button
						key={index}
						type="button"
						data-slot="color-preset"
						className="ring-ring size-6 rounded-sm border shadow-xs transition-transform outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
						style={{ background: preset }}
						aria-label={`Select ${preset}`}
						aria-pressed={isSelected(preset)}
						onClick={() => select(preset)}
					/>
				))}
			</div>
		</div>
	);
}

export type ColorValueEditorProps = React.ComponentProps<'div'> & {
	/** Whether to show the color-format selector. */
	showFormat?: boolean;
	/** Whether to show the editable color-value input. */
	showValue?: boolean;
	/** Whether to show the opacity percentage input. */
	showOpacity?: boolean;
};

/** Format selector, editable value and opacity input. */
export function ColorValueEditor({
	showFormat = true,
	showValue = true,
	showOpacity = true,
	className,
	...props
}: ColorValueEditorProps) {
	const picker = useColorPicker();
	const id = React.useId();
	const valueInputId = `color-picker-value-${id}`;
	const errorId = `${valueInputId}-error`;
	const [opacityDraft, setOpacityDraft] = React.useState<string | null>(null);

	const commitDraft = (event?: React.SyntheticEvent) => {
		event?.preventDefault();
		const parsed = parseColor(picker.draft, picker.state.h);
		if (parsed) picker.commit(parsed);
	};

	const commitOpacity = (rawValue: string) => {
		setOpacityDraft(null);
		if (rawValue.trim() === '') return;
		const opacity = Number(rawValue);
		if (!Number.isFinite(opacity)) return;
		picker.commit({ ...picker.state, a: Math.round(clamp(opacity, 0, 100)) / 100 });
	};

	return (
		<Field data-slot="color-value-editor" className={cn('grid gap-1.5', className)} {...props}>
			{showValue && <FieldLabel htmlFor={valueInputId}>Color value</FieldLabel>}
			{(showFormat || showValue || showOpacity) && (
				<div
					className={cn(
						'grid min-w-0 gap-2',
						showFormat && (showValue || showOpacity) ? 'grid-cols-[5rem_minmax(0,1fr)]' : 'grid-cols-1',
					)}>
					{showFormat && (
						<NativeSelect
							size="sm"
							aria-label="Color format"
							value={picker.format}
							onChange={(event) => {
								const value = event.target.value as ColorPickerFormat;
								if (!COLOR_FORMATS.includes(value)) return;
								picker.setFormat(value);
								picker.commit(picker.state, value);
							}}>
							{COLOR_FORMATS.map((option) => (
								<NativeSelectOption key={option} value={option}>
									{option.toUpperCase()}
								</NativeSelectOption>
							))}
						</NativeSelect>
					)}
					{(showValue || showOpacity) && (
						<ButtonGroup
							className={cn(
								'grid w-full min-w-0',
								showValue && showOpacity ? 'grid-cols-[minmax(0,65fr)_minmax(0,35fr)]' : 'grid-cols-1',
							)}>
							{showValue && (
								<InputGroup className="h-8 min-w-0">
									<InputGroupAddon align="inline-start">
										<div
											aria-hidden="true"
											className="size-4 rounded-full"
											style={{ background: formatColor(picker.state, 'rgb') }}
										/>
									</InputGroupAddon>
									<InputGroupInput
										className="h-8"
										id={valueInputId}
										value={picker.draft}
										aria-invalid={picker.invalidDraft || undefined}
										aria-describedby={picker.invalidDraft ? errorId : undefined}
										onChange={(event) => picker.setDraft(event.target.value)}
										onBlur={() => commitDraft()}
										onKeyDown={(event) => {
											if (event.key === 'Enter') commitDraft(event);
										}}
									/>
								</InputGroup>
							)}
							{showOpacity && (
								<InputGroup className="h-8 min-w-0">
									<InputGroupInput
										type="number"
										min={0}
										max={100}
										step={1}
										aria-label="Opacity percentage"
										className="[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
										value={opacityDraft ?? Math.round(picker.state.a * 100)}
										onChange={(event) => setOpacityDraft(event.target.value)}
										onBlur={(event) => commitOpacity(event.target.value)}
										onKeyDown={(event) => {
											if (event.key === 'Enter') commitOpacity(event.currentTarget.value);
										}}
									/>
									<InputGroupAddon align="inline-end">
										<PercentIcon aria-hidden="true" />
									</InputGroupAddon>
								</InputGroup>
							)}
						</ButtonGroup>
					)}
				</div>
			)}
			{showValue && picker.invalidDraft && <FieldError id={errorId}>Enter a valid CSS color.</FieldError>}
		</Field>
	);
}

interface EyeDropperConstructor {
	new (): { open(): Promise<{ sRGBHex: string }> };
}

function getEyeDropperConstructor(): EyeDropperConstructor | null {
	return (globalThis as typeof globalThis & { EyeDropper?: EyeDropperConstructor }).EyeDropper ?? null;
}

const adjustmentThumbClass =
	'ring-ring block size-4 rounded-full border-3 border-white shadow-md outline-none focus-visible:ring-2';

export type ColorAdjustmentControlsProps = React.ComponentProps<'div'> & {
	/** Whether to show the EyeDropper action. */
	showEyeDropper?: boolean;
	/** Whether to show the hue slider. */
	showHue?: boolean;
	/** Whether to show the opacity slider. */
	showOpacity?: boolean;
	/** Button variant used for the EyeDropper action. */
	eyeDropperVariant?: React.ComponentProps<typeof Button>['variant'];
};

/** EyeDropper action plus hue and opacity sliders. */
export function ColorAdjustmentControls({
	showEyeDropper = true,
	showHue = true,
	showOpacity = true,
	eyeDropperVariant = 'secondary',
	className,
	...props
}: ColorAdjustmentControlsProps) {
	const picker = useColorPicker();
	const [eyeDropperSupported, setEyeDropperSupported] = React.useState(false);
	React.useEffect(() => setEyeDropperSupported(getEyeDropperConstructor() !== null), []);

	const pickColorFromScreen = async () => {
		const EyeDropper = getEyeDropperConstructor();
		if (!EyeDropper) return;
		try {
			const { sRGBHex } = await new EyeDropper().open();
			const parsed = parseColor(sRGBHex, picker.state.h);
			if (parsed) picker.commit({ ...parsed, a: picker.state.a });
		} catch {
			// Closing the browser picker rejects the promise and should leave the color unchanged.
		}
	};

	const opaque = formatColor({ ...picker.state, a: 1 }, 'rgb');

	return (
		<div
			data-slot="color-adjustment-controls"
			className={cn(
				showEyeDropper && (showHue || showOpacity)
					? 'grid grid-cols-[2.25rem_1fr] items-center gap-3'
					: 'grid grid-cols-1 items-center gap-3',
				className,
			)}
			{...props}>
			{showEyeDropper && (
				<Button
					type="button"
					size="icon"
					variant={eyeDropperVariant}
					aria-label="Pick a color from the screen"
					disabled={!eyeDropperSupported}
					onClick={pickColorFromScreen}>
					<PipetteIcon className="text-muted-foreground/80" aria-hidden="true" />
				</Button>
			)}
			{(showHue || showOpacity) && (
				<div className="grid gap-2">
					{showHue && (
						<SliderPrimitive.Root
							className="group relative flex h-4 w-full touch-none items-center select-none"
							value={[picker.state.h]}
							min={0}
							max={360}
							step={1}
							aria-label="Hue"
							onValueChange={(values) => picker.commit({ ...picker.state, h: values[0] ?? picker.state.h })}>
							<SliderPrimitive.Track
								data-slot="slider-track"
								className="relative h-3 w-full grow overflow-hidden rounded-full border"
								style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
							/>
							<SliderPrimitive.Thumb
								aria-label="Hue"
								className={adjustmentThumbClass}
								style={{ backgroundColor: formatColor({ h: picker.state.h, s: 100, v: 100, a: 1 }, 'rgb') }}
							/>
						</SliderPrimitive.Root>
					)}
					{showOpacity && (
						<SliderPrimitive.Root
							className="group relative flex h-4 w-full touch-none items-center select-none"
							value={[picker.state.a * 100]}
							min={0}
							max={100}
							step={1}
							aria-label="Opacity"
							onValueChange={(values) =>
								picker.commit({ ...picker.state, a: (values[0] ?? picker.state.a * 100) / 100 })
							}>
							<SliderPrimitive.Track
								data-slot="slider-track"
								className="relative h-3 w-full grow overflow-hidden rounded-full border"
								style={{
									background: `linear-gradient(to right, transparent, ${opaque}), repeating-conic-gradient(#d4d4d8 0 25%, white 0 50%) 0 / 8px 8px`,
								}}
							/>
							<SliderPrimitive.Thumb
								aria-label="Opacity"
								className={adjustmentThumbClass}
								style={{ backgroundColor: formatColor(picker.state, 'rgb') }}
							/>
						</SliderPrimitive.Root>
					)}
				</div>
			)}
		</div>
	);
}
