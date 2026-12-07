import { cn } from '@/lib/utils';
import {
	addDays,
	addMonths,
	endOfDay,
	endOfMonth,
	isAfter,
	isBefore,
	isSameDay,
	isSameMonth,
	setMonth,
	setYear,
	startOfDay,
	startOfMonth,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as React from 'react';
import { Button, buttonVariants } from './button';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './select';

export type CalendarCaptionLayout = 'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years';

export const calendarI18n = {
	weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
	weekdayLabels: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
	months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	years: (startYear?: number, endYear?: number) => {
		const currentYear = new Date().getFullYear();
		const first = startYear ?? currentYear - 100;
		const last = endYear ?? currentYear + 10;
		return Array.from({ length: last - first + 1 }, (_, i) => first + i);
	},
	formatHeader: (month: number, year: number) =>
		new Date(year, month).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
	formatMonth: (month: number) => new Date(2000, month).toLocaleDateString(undefined, { month: 'short' }),
	formatYear: (year: number) => new Date(year, 0).toLocaleDateString(undefined, { year: 'numeric' }),
};

type CalendarBaseProps = {
	className?: string;
	min?: Date;
	max?: Date;
	disabled?: boolean;
	dateDisabled?: (date: Date) => boolean;
	weekStartsOn?: number;
	highlightDays?: Date[];
	defaultFocusedDate?: Date;
	captionLayout?: CalendarCaptionLayout;
	/** Custom day cell content (defaults to the day of month). */
	renderDay?: (date: Date) => React.ReactNode;
	/** Extra classes merged into every day button. */
	dayClassName?: string;
};

type CellState = {
	selected: boolean;
	start?: boolean;
	end?: boolean;
	between?: boolean;
};

const dayButtonClass = cn(
	buttonVariants({ variant: 'ghost', size: 'icon' }),
	'data-[today=true]:bg-muted focus-visible:border-ring focus-visible:ring-ring/50 data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:bg-muted/50 dark:hover:text-foreground relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal focus-visible:relative focus-visible:z-10 focus-visible:ring-[3px] data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-e-(--cell-radius) data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-s-(--cell-radius) [&>span]:text-xs [&>span]:opacity-70',
	'data-[outside=true]:opacity-50',
	"data-[highlighted]:before:absolute data-[highlighted]:before:start-1/2 data-[highlighted]:before:bottom-1 data-[highlighted]:before:h-1 data-[highlighted]:before:w-1 data-[highlighted]:before:-translate-x-1/2 data-[highlighted]:before:rounded-full data-[highlighted]:before:bg-destructive data-[highlighted]:before:content-['']",
	'aria-disabled:pointer-events-none aria-disabled:opacity-50',
);

const singleCellClass =
	'group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:first-child[data-selected=true]_button]:rounded-s-(--cell-radius) [&:last-child[data-selected=true]_button]:rounded-e-(--cell-radius)';

const rangeCellClass =
	'group/day has-[button[data-range-start=true]]:bg-muted has-[button[data-range-start=true]]:after:bg-muted has-[button[data-range-end=true]]:bg-muted has-[button[data-range-end=true]]:after:bg-muted relative isolate z-0 aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none has-[button[data-range-end=true]]:rounded-e-(--cell-radius) has-[button[data-range-end=true]]:after:absolute has-[button[data-range-end=true]]:after:inset-y-0 has-[button[data-range-end=true]]:after:start-0 has-[button[data-range-end=true]]:after:w-4 has-[button[data-range-start=true]]:rounded-s-(--cell-radius) has-[button[data-range-start=true]]:after:absolute has-[button[data-range-start=true]]:after:inset-y-0 has-[button[data-range-start=true]]:after:end-0 has-[button[data-range-start=true]]:after:w-4 [&:first-child[data-selected=true]_button]:rounded-s-(--cell-radius) [&:last-child[data-selected=true]_button]:rounded-e-(--cell-radius)';

function constrain(date: Date, min?: Date, max?: Date): Date {
	if (min && isBefore(date, startOfDay(min))) return min;
	if (max && isAfter(date, endOfDay(max))) return max;
	return date;
}

function monthDays(month: Date, weekStartsOn: number): Date[] {
	let first = startOfMonth(month);
	let last = endOfMonth(month);
	while (first.getDay() !== weekStartsOn) first = addDays(first, -1);
	const weekEndsOn = (weekStartsOn + 6) % 7;
	while (last.getDay() !== weekEndsOn) last = addDays(last, 1);
	const days: Date[] = [];
	for (let day = first; day <= last; day = addDays(day, 1)) days.push(startOfDay(day));
	return days;
}

function CalendarCore({
	className,
	min,
	max,
	disabled = false,
	dateDisabled,
	weekStartsOn = 0,
	highlightDays = [],
	captionLayout = 'label',
	renderDay,
	dayClassName,
	initialFocus,
	resetKey,
	cellState,
	onSelect,
	variant,
}: CalendarBaseProps & {
	initialFocus: Date;
	resetKey: string;
	cellState: (date: Date) => CellState;
	onSelect: (date: Date) => void;
	variant: 'single' | 'range';
}) {
	const [focusedDate, setFocusedDate] = React.useState(() => constrain(initialFocus, min, max));
	const gridRef = React.useRef<HTMLTableElement>(null);
	const pendingFocus = React.useRef(false);

	React.useEffect(() => {
		setFocusedDate(constrain(initialFocus, min, max));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [resetKey]);

	React.useEffect(() => {
		if (!pendingFocus.current) return;
		pendingFocus.current = false;
		gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
	}, [focusedDate]);

	const isDisabled = (date: Date) =>
		disabled ||
		(!!min && isBefore(date, startOfDay(min))) ||
		(!!max && isAfter(date, endOfDay(max))) ||
		!!dateDisabled?.(date);

	const days = monthDays(focusedDate, weekStartsOn);
	const weeks: Date[][] = [];
	for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
	const weekdays = Array.from({ length: 7 }, (_, i) => (weekStartsOn + i) % 7);
	const today = new Date();

	const previousDisabled = disabled || (!!min && isBefore(endOfMonth(addMonths(focusedDate, -1)), startOfDay(min)));
	const nextDisabled = disabled || (!!max && isAfter(startOfMonth(addMonths(focusedDate, 1)), endOfDay(max)));

	const moveFocus = (date: Date) => {
		if (isDisabled(date)) return;
		pendingFocus.current = true;
		setFocusedDate(date);
	};

	const handleKeyDown = (event: React.KeyboardEvent, date: Date) => {
		const map: Record<string, Date> = {
			ArrowLeft: addDays(date, -1),
			ArrowRight: addDays(date, 1),
			ArrowUp: addDays(date, -7),
			ArrowDown: addDays(date, 7),
			PageUp: addMonths(date, -1),
			PageDown: addMonths(date, 1),
		};
		const target = map[event.key];
		if (target) {
			event.preventDefault();
			moveFocus(target);
		}
	};

	const selectClass = 'gap-0 px-1.5 py-2 [&>svg]:ms-1';
	const monthSelect = (
		<Select
			value={String(focusedDate.getMonth())}
			onValueChange={(value) => setFocusedDate(constrain(setMonth(focusedDate, Number(value)), min, max))}>
			<SelectTrigger size="sm" data-calendar-select="month" className={cn(selectClass, 'order-1')}>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="max-h-80">
				<SelectGroup>
					{calendarI18n.months.map((month, index) => (
						<SelectItem key={month} value={String(index)}>
							{month}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
	const yearSelect = (
		<Select
			value={String(focusedDate.getFullYear())}
			onValueChange={(value) => setFocusedDate(constrain(setYear(focusedDate, Number(value)), min, max))}>
			<SelectTrigger size="sm" data-calendar-select="year" className={cn(selectClass, 'order-3')}>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="max-h-80">
				<SelectGroup>
					{calendarI18n.years(min?.getFullYear(), max?.getFullYear()).map((year) => (
						<SelectItem key={year} value={String(year)}>
							{year}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);

	return (
		<div
			data-slot="calendar"
			className={cn(
				'group/calendar bg-background block p-3 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
				className,
			)}>
			<div className={cn('inline-flex flex-col', variant === 'range' ? 'space-y-4' : 'gap-4')}>
				<div className="flex w-full items-center justify-between gap-1.5">
					<Button
						variant="ghost"
						aria-label="Go to the previous month"
						data-calendar-nav="previous"
						aria-disabled={previousDisabled || undefined}
						disabled={previousDisabled}
						className="order-first size-(--cell-size) p-0 select-none aria-disabled:opacity-50"
						onClick={() => setFocusedDate(constrain(addMonths(focusedDate, -1), min, max))}>
						<ChevronLeft className="rtl:rotate-180" />
					</Button>
					{captionLayout === 'dropdown' && (
						<>
							{monthSelect}
							{yearSelect}
						</>
					)}
					{captionLayout === 'dropdown-months' && (
						<>
							{monthSelect}
							<div className="order-4 text-sm font-medium" data-calendar-header="" aria-live="polite">
								{calendarI18n.formatYear(focusedDate.getFullYear())}
							</div>
						</>
					)}
					{captionLayout === 'dropdown-years' && (
						<>
							<div className="order-2 text-sm font-medium" data-calendar-header="" aria-live="polite">
								{calendarI18n.formatMonth(focusedDate.getMonth())}
							</div>
							{yearSelect}
						</>
					)}
					{captionLayout === 'label' && (
						<div className="order-5 text-sm font-medium" data-calendar-header="" aria-live="polite">
							{calendarI18n.formatHeader(focusedDate.getMonth(), focusedDate.getFullYear())}
						</div>
					)}
					<Button
						variant="ghost"
						aria-label="Go to the next month"
						data-calendar-nav="next"
						aria-disabled={nextDisabled || undefined}
						disabled={nextDisabled}
						className="order-last size-(--cell-size) p-0 select-none aria-disabled:opacity-50"
						onClick={() => setFocusedDate(constrain(addMonths(focusedDate, 1), min, max))}>
						<ChevronRight className="rtl:rotate-180" />
					</Button>
				</div>
				<table ref={gridRef} role="grid" className="w-full border-collapse space-y-1">
					<thead aria-hidden="true">
						<tr className="flex">
							{weekdays.map((weekday) => (
								<th
									key={weekday}
									scope="col"
									aria-label={calendarI18n.weekdayLabels[weekday]}
									className="text-muted-foreground flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal select-none">
									{calendarI18n.weekdays[weekday]}
								</th>
							))}
						</tr>
					</thead>
					<tbody role="rowgroup">
						{weeks.map((week) => (
							<tr key={week[0]!.getTime()} className="mt-2 flex w-full">
								{week.map((date) => {
									const state = cellState(date);
									const outside = !isSameMonth(date, focusedDate);
									const dayDisabled = isDisabled(date);
									const focusable = isSameDay(date, focusedDate);
									return (
										<td
											key={date.getTime()}
											role="gridcell"
											data-selected={state.selected || undefined}
											className={variant === 'range' ? rangeCellClass : singleCellClass}>
											<button
												type="button"
												data-calendar-day=""
												tabIndex={focusable ? 0 : -1}
												aria-pressed={state.selected}
												aria-disabled={dayDisabled || undefined}
												data-disabled={dayDisabled || undefined}
												data-today={(isSameDay(date, today) && !state.selected) || undefined}
												data-outside={(!state.selected && outside && !state.end && !state.start) || undefined}
												data-selected={state.selected || undefined}
												data-selected-single={
													(state.selected && !state.start && !state.end && !state.between) || undefined
												}
												data-range-start={state.start || undefined}
												data-range-end={state.end || undefined}
												data-range-middle={state.between || undefined}
												data-highlighted={highlightDays.some((d) => isSameDay(d, date)) || undefined}
												className={cn(dayButtonClass, dayClassName)}
												onClick={() => {
													if (dayDisabled) return;
													setFocusedDate(date);
													onSelect(date);
												}}
												onKeyDown={(event) => handleKeyDown(event, date)}>
												{renderDay ? renderDay(date) : date.getDate()}
											</button>
										</td>
									);
								})}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export type CalendarProps = CalendarBaseProps & {
	date?: Date;
	onDateChange?: (date: Date | undefined) => void;
};

/** Single-date calendar. */
export function Calendar({ date, onDateChange, defaultFocusedDate, ...props }: CalendarProps) {
	return (
		<CalendarCore
			{...props}
			variant="single"
			initialFocus={defaultFocusedDate ?? date ?? new Date()}
			resetKey={`${defaultFocusedDate?.getTime()}-${date?.getTime()}`}
			cellState={(day) => ({ selected: !!date && isSameDay(day, date) })}
			onSelect={(day) => onDateChange?.(date && isSameDay(day, date) ? undefined : day)}
		/>
	);
}

export type CalendarRangeProps = CalendarBaseProps & {
	startDate?: Date;
	endDate?: Date;
	onRangeChange?: (range: { start: Date | undefined; end: Date | undefined }) => void;
	onStartDateChange?: (date: Date | undefined) => void;
	onEndDateChange?: (date: Date | undefined) => void;
};

/** Date-range calendar. */
export function CalendarRange({
	startDate,
	endDate,
	onRangeChange: onRangeChangeProp,
	onStartDateChange,
	onEndDateChange,
	defaultFocusedDate,
	...props
}: CalendarRangeProps) {
	const onRangeChange = (range: { start: Date | undefined; end: Date | undefined }) => {
		onRangeChangeProp?.(range);
		onStartDateChange?.(range.start);
		onEndDateChange?.(range.end);
	};
	const select = (date: Date) => {
		if (!startDate && !endDate) return onRangeChange({ start: date, end: undefined });
		if (startDate && !endDate) {
			if (isAfter(date, startDate)) return onRangeChange({ start: startDate, end: date });
			if (isBefore(date, startDate)) return onRangeChange({ start: date, end: startDate });
			return onRangeChange({ start: startDate, end: date });
		}
		onRangeChange({ start: date, end: undefined });
	};
	return (
		<CalendarCore
			{...props}
			variant="range"
			initialFocus={defaultFocusedDate ?? startDate ?? new Date()}
			resetKey={`${defaultFocusedDate?.getTime()}-${startDate?.getTime()}`}
			cellState={(day) => {
				const start = !!startDate && isSameDay(day, startDate);
				const end = !!endDate && isSameDay(day, endDate);
				const between = !!startDate && !!endDate && isAfter(day, startDate) && isBefore(day, endDate) && !start && !end;
				return { selected: start || end || between, start, end, between };
			}}
			onSelect={select}
		/>
	);
}

export type CalendarMultiProps = CalendarBaseProps & {
	dates?: Date[];
	onDatesChange?: (dates: Date[]) => void;
	minSelection?: number;
	maxSelection?: number;
};

/** Multiple-date calendar. */
export function CalendarMulti({
	dates = [],
	onDatesChange,
	minSelection = 0,
	maxSelection,
	defaultFocusedDate,
	...props
}: CalendarMultiProps) {
	const select = (date: Date) => {
		const isSelected = dates.some((d) => isSameDay(d, date));
		if (isSelected) {
			if (dates.length === minSelection) return;
			onDatesChange?.(dates.filter((d) => !isSameDay(d, date)));
		} else if (maxSelection !== undefined && dates.length === maxSelection) {
			onDatesChange?.([date]);
		} else {
			onDatesChange?.([...dates, date]);
		}
	};
	return (
		<CalendarCore
			{...props}
			variant="single"
			initialFocus={defaultFocusedDate ?? new Date()}
			resetKey={`${defaultFocusedDate?.getTime()}`}
			cellState={(day) => ({ selected: dates.some((d) => isSameDay(d, day)) })}
			onSelect={select}
		/>
	);
}
