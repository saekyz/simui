import { cn } from '@/lib/utils';
import { Slider as SliderPrimitive } from 'radix-ui';
import * as React from 'react';

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
	/** Render tick marks under the track. */
	showTicks?: boolean;
	/** Maximum number of ticks before ticks are thinned out. */
	maxTicks?: number;
	/** Show a label on every n-th tick (0 hides all labels). */
	tickLabelInterval?: number;
	formatTick?: (tick: number) => string;
	trackClassName?: string;
	rangeClassName?: string;
	thumbClassName?: string;
};

export function sliderTicks(min: number, max: number, step: number, maxTicks: number): number[] {
	if (step <= 0 || min > max) return [];
	const totalCount = Math.floor((max - min) / step) + 1;
	const all = Array.from({ length: totalCount }, (_, i) => min + i * step);
	if (totalCount <= maxTicks) return all;
	const stride = Math.ceil(totalCount / maxTicks);
	return all.filter((_, index) => index % stride === 0);
}

export function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	step = 1,
	showTicks = false,
	maxTicks = 25,
	tickLabelInterval = 2,
	formatTick = (tick) => tick.toString(),
	trackClassName,
	rangeClassName,
	thumbClassName,
	orientation = 'horizontal',
	inverted,
	...props
}: SliderProps) {
	const values = React.useMemo(
		() => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
		[value, defaultValue, min],
	);
	const ticks = showTicks ? sliderTicks(min, max, step, maxTicks) : [];

	return (
		<div
			data-slot="slider-wrapper"
			data-orientation={orientation}
			data-inverted={inverted ? '' : undefined}
			data-disabled={props.disabled ? '' : undefined}
			className={cn(
				'group flex w-full touch-none flex-col select-none data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-row data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
				className,
			)}>
			<SliderPrimitive.Root
				data-slot="slider"
				defaultValue={defaultValue}
				value={value}
				min={min}
				max={max}
				step={step}
				orientation={orientation}
				inverted={inverted}
				className="relative flex w-full items-center group-data-vertical:h-full group-data-vertical:w-auto group-data-vertical:flex-col"
				{...props}>
				<SliderPrimitive.Track
					data-slot="slider-track"
					className={cn(
						'bg-muted relative grow overflow-hidden rounded-full data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5',
						trackClassName,
					)}>
					<SliderPrimitive.Range
						data-slot="slider-range"
						className={cn(
							'bg-primary absolute select-none data-horizontal:h-full data-vertical:w-full',
							rangeClassName,
						)}
					/>
				</SliderPrimitive.Track>
				{values.map((_, index) => (
					<SliderPrimitive.Thumb
						data-slot="slider-thumb"
						key={index}
						className={cn(
							'border-primary ring-ring/50 relative block size-4 shrink-0 rounded-full border bg-white shadow-sm transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden',
							thumbClassName,
						)}
					/>
				))}
			</SliderPrimitive.Root>
			{showTicks && (
				<div className="text-muted-foreground mt-3 flex w-full items-start justify-between gap-1 px-2 text-xs font-medium group-data-horizontal:group-data-inverted:flex-row-reverse group-data-vertical:ms-3 group-data-vertical:mt-0 group-data-vertical:w-auto group-data-vertical:flex-col-reverse group-data-vertical:px-0 group-data-vertical:py-2 group-data-vertical:group-data-inverted:flex-col">
					{ticks.map((tick, index) => {
						const skip = tickLabelInterval === 0 || index % tickLabelInterval !== 0;
						return (
							<div
								key={tick}
								data-skip={skip ? '' : undefined}
								className="group/tick flex w-0 flex-col items-center justify-center gap-2 group-data-vertical:h-0 group-data-vertical:w-auto group-data-vertical:flex-row">
								<div className="bg-muted-foreground/70 h-1 w-px group-data-vertical:h-px group-data-vertical:w-1 group-data-horizontal:group-data-[skip]/tick:h-0.5 group-data-vertical:group-data-[skip]/tick:w-0.5" />
								<div className="text-center group-data-[skip]/tick:opacity-0">{formatTick(tick)}</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
}
