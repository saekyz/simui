import { cn } from '@/lib/utils';
import { Slider as SliderPrimitive } from 'radix-ui';
import * as React from 'react';

type SimSliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
	/** Text shown on the left side of the track. */
	label?: string;
};

/**
 * Tall slider with its label and value drawn inside the track. The range "thumb" bar fades
 * when it would overlap the label or the value.
 */
export function SimSlider({
	className,
	label,
	value,
	defaultValue,
	onValueChange,
	min = 0,
	max = 100,
	...props
}: SimSliderProps) {
	const [internal, setInternal] = React.useState<number[]>(defaultValue ?? [min]);
	const values = value ?? internal;
	const trackRef = React.useRef<HTMLSpanElement>(null);
	const labelRef = React.useRef<HTMLDivElement>(null);
	const valueRef = React.useRef<HTMLDivElement>(null);
	const [widths, setWidths] = React.useState({ track: 0, label: 0, value: 0 });

	React.useLayoutEffect(() => {
		const measure = () =>
			setWidths({
				track: trackRef.current?.offsetWidth ?? 0,
				label: labelRef.current?.offsetWidth ?? 0,
				value: valueRef.current?.offsetWidth ?? 0,
			});
		measure();
		if (typeof ResizeObserver === 'undefined' || !trackRef.current) return;
		const observer = new ResizeObserver(measure);
		observer.observe(trackRef.current);
		return () => observer.disconnect();
	}, [values]);

	const current = values[0] ?? 0;
	const percentage = max > min ? ((current - min) / (max - min)) * 100 : 0;
	const rangeSize = (percentage * widths.track) / 100;
	const isLabelOverlap = !!label && rangeSize >= 24 && rangeSize <= widths.label + 30;
	const isValueOverlap = rangeSize >= widths.track - widths.value - 4 && rangeSize < widths.track - 5;

	return (
		<SliderPrimitive.Root
			data-slot="sim-slider"
			value={values}
			min={min}
			max={max}
			onValueChange={(next) => {
				setInternal(next);
				onValueChange?.(next);
			}}
			className={cn(
				'group relative flex w-full touch-none flex-col justify-center select-none data-disabled:pointer-events-none data-disabled:opacity-40',
				className,
			)}
			{...props}>
			<div className="relative flex w-full items-center group-data-vertical:w-auto group-data-vertical:flex-col">
				<SliderPrimitive.Track
					ref={trackRef}
					className="bg-muted relative h-9 w-full grow overflow-hidden rounded-[8px]">
					<div className="absolute top-1/2 z-2 flex w-full -translate-y-1/2 justify-between px-4">
						<div ref={labelRef} className="text-muted-foreground font-medium">
							{label}
						</div>
						<div ref={valueRef}>{values.join(',')}</div>
					</div>
					<SliderPrimitive.Range
						className={cn(
							'bg-ring/30 after:bg-muted-foreground absolute h-full rounded-[8px] after:absolute after:top-1/2 after:right-2 after:h-[60%] after:w-1 after:-translate-y-1/2 after:rounded-full after:transition-all after:duration-200',
							rangeSize < 20 && 'after:left-2',
							(isLabelOverlap || isValueOverlap) && 'after:h-4 after:opacity-50',
						)}
					/>
				</SliderPrimitive.Track>
				{values.map((_, i) => (
					<SliderPrimitive.Thumb key={i} className="block outline-none" />
				))}
			</div>
		</SliderPrimitive.Root>
	);
}
