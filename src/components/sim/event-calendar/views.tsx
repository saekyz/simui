import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
	addDays,
	addHours,
	addMinutes,
	eachDayOfInterval,
	eachHourOfInterval,
	endOfMonth,
	endOfWeek,
	format,
	isSameDay,
	isSameMonth,
	isToday,
	isWithinInterval,
	startOfDay,
	startOfMonth,
	startOfWeek,
} from 'date-fns';
import { CalendarMinus2Icon } from 'lucide-react';
import * as React from 'react';
import {
	buildAllDayEventViews,
	buildDayBuckets,
	getDayKey,
	isInteractiveCalendarTarget,
	normalizeCalendarEvents,
	type AllDayEventView,
	type CalendarDayBucket,
} from './calendar-view-model';
import { AgendaDaysToShow, EndHour, StartHour } from './constants';
import { DropZone, dragProps } from './drag';
import { EventItem } from './event-item';
import { EventPositioningService } from './event-positioning';
import type { CalendarEvent, EventDuration, PositionedEvent } from './type';

type ViewProps = {
	currentDate: Date;
	events: CalendarEvent[];
	onEventSelect?: (event: CalendarEvent) => void;
	onEventCreate?: (duration: EventDuration) => void;
	onEventUpdated?: (event: CalendarEvent) => void;
};

const positioning = new EventPositioningService();

/** Re-renders every minute and reports where the "now" line belongs. */
function useCurrentTimeIndicator(currentDate: Date, view: 'day' | 'week') {
	const [now, setNow] = React.useState<Date | null>(null);
	React.useEffect(() => {
		setNow(new Date());
		const id = setInterval(() => setNow(new Date()), 60000);
		return () => clearInterval(id);
	}, []);
	if (!now) return null;
	const totalMinutes = (now.getHours() - StartHour) * 60 + now.getMinutes();
	const currentTimePosition = (totalMinutes / ((EndHour - StartHour) * 60)) * 100;
	const currentTimeVisible =
		view === 'day'
			? isSameDay(now, currentDate)
			: isWithinInterval(now, {
					start: startOfWeek(currentDate, { weekStartsOn: 0 }),
					end: endOfWeek(currentDate, { weekStartsOn: 0 }),
				});
	return { currentTimePosition, currentTimeVisible };
}

function quarterCellClass(quarter: number, hover: boolean) {
	return cn(
		'data-dragging:bg-accent flex h-full flex-col overflow-hidden',
		hover && 'hover:bg-muted/60',
		'absolute h-[calc(64px/4)] w-full',
		quarter === 0 && 'top-0',
		quarter === 1 && 'top-[calc(64px/4)]',
		quarter === 2 && 'top-[calc(64px/4*2)]',
		quarter === 3 && 'top-[calc(64px/4*3)]',
	);
}

function hoursOf(date: Date) {
	const dayStart = startOfDay(date);
	return eachHourOfInterval({ start: addHours(dayStart, StartHour), end: addHours(dayStart, EndHour - 1) });
}

function HourLabels({ hours }: { hours: Date[] }) {
	return (
		<div className="border-border/70 grid auto-cols-fr border-r">
			{hours.map((hour, index) => (
				<div key={hour.toString()} className="border-border/70 relative h-16 border-b last:border-b-0">
					{index > 0 && (
						<span className="bg-background text-muted-foreground/70 absolute -top-3 left-0 flex h-6 w-16 max-w-full items-center justify-end pe-2 text-[10px] sm:pe-4 sm:text-xs">
							{format(hour, 'h a')}
						</span>
					)}
				</div>
			))}
		</div>
	);
}

function TimeIndicator({ position, today }: { position: number; today: boolean }) {
	return (
		<div className="pointer-events-none absolute right-0 left-0 z-20" style={{ top: `${position}%` }}>
			<div className="relative flex items-center">
				{today ? (
					<>
						<div className="bg-primary absolute -left-1 h-2 w-2 rounded-full" />
						<div className="bg-primary h-0.5 w-full" />
					</>
				) : (
					<div className="border-primary mx-px w-full border-t-2 border-dashed" />
				)}
			</div>
		</div>
	);
}

/** A day column of 15-minute drop/click slots with positioned events. */
function TimeGridColumn({
	day,
	hours,
	positioned,
	hover,
	eventZ,
	onEventSelect,
	onEventCreate,
	onEventUpdated,
	children,
}: {
	day: Date;
	hours: Date[];
	positioned: PositionedEvent[];
	hover: boolean;
	eventZ: string;
	children?: React.ReactNode;
} & Pick<ViewProps, 'onEventSelect' | 'onEventCreate' | 'onEventUpdated'>) {
	const byQuarter = new Map<string, PositionedEvent[]>();
	for (const event of positioned) {
		const key = `${event.startHour}-${event.startQuarter}`;
		byQuarter.set(key, [...(byQuarter.get(key) ?? []), event]);
	}
	const dayStart = startOfDay(day);
	return (
		<>
			{children}
			{hours.map((hour) => (
				<div key={hour.toString()} className="border-border/70 relative h-16 border-b last:border-b-0">
					{[0, 1, 2, 3].map((quarter) => {
						const startDate = addMinutes(dayStart, hour.getHours() * 60 + quarter * 15);
						const events = byQuarter.get(`${hour.getHours()}-${quarter}`) ?? [];
						return (
							<DropZone
								key={quarter}
								id={`day-${startDate.toString()}`}
								className={quarterCellClass(quarter, hover)}
								resolveStart={() => new Date(startDate)}
								onEventDrop={(event) => onEventUpdated?.(event)}
								onClick={(event) => {
									if (isInteractiveCalendarTarget(event.nativeEvent)) return;
									onEventCreate?.({ startDate: new Date(startDate), endDate: addMinutes(startDate, 15) });
								}}>
								{events.map((positionedEvent) => (
									<div
										key={positionedEvent.event.id}
										data-calendar-drag=""
										{...dragProps(positionedEvent.event)}
										className={cn('absolute px-0.5', eventZ)}
										style={{
											height: positionedEvent.height,
											left: `${positionedEvent.left * 100}%`,
											width: `${positionedEvent.width * 100}%`,
											zIndex: positionedEvent.zIndex,
										}}>
										<EventItem
											event={positionedEvent.event}
											view="week"
											height={positionedEvent.height}
											isFirstDay
											isLastDay
											onClick={() => onEventSelect?.(positionedEvent.event)}
										/>
									</div>
								))}
							</DropZone>
						);
					})}
				</div>
			))}
		</>
	);
}

function AllDayItem({ view, withTitle }: { view: AllDayEventView; withTitle: boolean }) {
	return (
		<div className={cn(view.isFirstDay && 'pl-1', view.isLastDay && 'pr-1')}>
			<EventItem view="month" event={view.event} isFirstDay={view.isFirstDay} isLastDay={view.isLastDay}>
				{withTitle ? <div className="truncate">{view.event.title}</div> : null}
			</EventItem>
		</div>
	);
}

export function MonthView({ currentDate, events, onEventSelect, onEventCreate, onEventUpdated }: ViewProps) {
	const days = React.useMemo(() => {
		const calendarStart = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 0 });
		const calendarEnd = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 0 });
		return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
	}, [currentDate]);
	const weekdays = Array.from({ length: 7 }, (_, i) => format(addDays(startOfWeek(new Date()), i), 'EEE'));
	const buckets = React.useMemo(() => buildDayBuckets(days, normalizeCalendarEvents(events), 3), [days, events]);
	const weeks: CalendarDayBucket[][] = [];
	let week: CalendarDayBucket[] = [];
	days.forEach((day, i) => {
		const bucket = buckets.get(getDayKey(day));
		if (bucket) week.push(bucket);
		if (week.length === 7 || i === days.length - 1) {
			weeks.push(week);
			week = [];
		}
	});

	return (
		<div data-slot="month-view" className="contents">
			<div className="border-border/70 grid grid-cols-7 border-b">
				{weekdays.map((weekday) => (
					<div key={weekday} className="text-muted-foreground/70 py-2 text-center text-sm">
						{weekday}
					</div>
				))}
			</div>
			<div className="grid flex-1 auto-rows-fr">
				{weeks.map((weekBuckets) => (
					<div key={weekBuckets[0].key} className="grid grid-cols-7 [&:last-child>*]:border-b-0">
						{weekBuckets.map((dayBucket) => (
							<div
								key={dayBucket.key}
								className="group border-border/70 data-outside-cell:bg-muted/25 data-outside-cell:text-muted-foreground/70 border-r border-b last:border-r-0"
								data-today={isToday(dayBucket.date) || undefined}
								data-outside-cell={!isSameMonth(dayBucket.date, currentDate) || undefined}>
								<div className="group-data-today:bg-primary group-data-today:text-primary-foreground mt-1 ml-1 inline-flex size-6 items-center justify-center rounded-full text-sm">
									{format(dayBucket.date, 'd')}
								</div>
								<DropZone
									id={'day-' + dayBucket.key}
									className="min-h-[calc((24+4)*2px)] sm:min-h-[calc((24+4)*3px)] lg:min-h-[calc((24+4)*4px)]"
									resolveStart={(moved) => {
										const start = new Date(dayBucket.date);
										const original = new Date(moved.start);
										start.setHours(
											original.getHours(),
											original.getMinutes(),
											original.getSeconds(),
											original.getMilliseconds(),
										);
										return start;
									}}
									onEventDrop={(event) => onEventUpdated?.(event)}
									onClick={(event) => {
										if (isInteractiveCalendarTarget(event.nativeEvent)) return;
										onEventCreate?.({ startDate: new Date(dayBucket.date) });
									}}>
									{dayBucket.visibleEvents.map((eventView) => (
										<div
											key={eventView.event.id}
											data-calendar-drag=""
											{...dragProps(eventView.event, eventView.isFirstDay)}
											className={cn(
												'pt-1',
												eventView.isLastDay && 'pr-1',
												eventView.isFirstDay && 'z-20 pl-1',
												!eventView.isFirstDay && 'opacity-75',
											)}
											onClick={(e) => e.stopPropagation()}
											aria-label={
												eventView.isFirstDay
													? `Drag to move event: ${eventView.event.title}`
													: `Event continuation: ${eventView.event.title}`
											}
											role="button"
											tabIndex={eventView.isFirstDay ? 0 : -1}>
											<EventItem
												event={eventView.event}
												view="month"
												isFirstDay={eventView.isFirstDay}
												isLastDay={eventView.isLastDay}
												onClick={() => onEventSelect?.(eventView.event)}>
												{eventView.isFirstDay ? undefined : (
													<div className="invisible truncate" aria-hidden="true">
														{eventView.event.title}
													</div>
												)}
											</EventItem>
										</div>
									))}
									{dayBucket.hasMoreEvents && (
										<Popover>
											<div className="z-10 px-1" onClick={(e) => e.stopPropagation()}>
												<PopoverTrigger asChild>
													<button
														data-calendar-popover-trigger=""
														className="focus-visible:border-ring focus-visible:ring-ring/50 text-muted-foreground hover:text-foreground hover:bg-muted/50 mt-1 flex h-6 w-full items-center overflow-hidden rounded-sm px-1 text-left text-[10px] backdrop-blur-md transition outline-none select-none focus-visible:ring-[3px] sm:px-2 sm:text-xs">
														+ {dayBucket.remainingCount} more
													</button>
												</PopoverTrigger>
											</div>
											<PopoverContent className="grid w-48 gap-1 p-3" sideOffset={5}>
												<span className="text-sm font-medium">{format(dayBucket.date, 'EEE dd')}</span>
												<div className="grid gap-1">
													{dayBucket.eventViews.map((eventView) => (
														<EventItem
															key={eventView.event.id}
															view="month"
															className="rounded-sm"
															event={eventView.event}
															isFirstDay={eventView.isFirstDay}
															isLastDay={eventView.isLastDay}
														/>
													))}
												</div>
											</PopoverContent>
										</Popover>
									)}
								</DropZone>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

export function WeekView({ currentDate, events, onEventSelect, onEventCreate, onEventUpdated }: ViewProps) {
	const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
	const days = React.useMemo(
		() => eachDayOfInterval({ start: startOfWeek(currentDate), end: endOfWeek(currentDate) }),
		[currentDate],
	);
	const normalized = React.useMemo(() => normalizeCalendarEvents(events), [events]);
	const positioned = React.useMemo(() => positioning.processEventsForWeek(normalized, days), [normalized, days]);
	const hours = hoursOf(currentDate);
	const indicator = useCurrentTimeIndicator(currentDate, 'week');
	const allDay = days.map((day, i) => buildAllDayEventViews(day, normalized, weekStart, i));
	const showAllDay = allDay.some((d) => d.length > 0);

	return (
		<div data-slot="week-view" className="flex h-full flex-col">
			<div className="bg-background/80 border-border/70 top-0 z-30 grid grid-cols-8 border-b backdrop-blur-md">
				<div className="text-muted-foreground/70 py-2 text-center text-sm">
					<span className="max-[479px]:sr-only">{format(new Date(), 'O')}</span>
				</div>
				{days.map((day) => (
					<div
						key={day.toString()}
						className="data-today:text-foreground text-muted-foreground/70 py-2 text-center text-sm data-today:font-medium"
						data-today={isToday(day) || undefined}>
						<span className="sm:hidden">
							{format(day, 'E')} {format(day, 'd')}
						</span>
						<span className="max-sm:hidden">{format(day, 'EEE dd')}</span>
					</div>
				))}
			</div>

			{showAllDay && (
				<div className="border-border/70 bg-muted/50 border-b">
					<div className="grid grid-cols-8">
						<div className="border-border/70 relative border-r">
							<span className="text-muted-foreground/70 absolute bottom-0 left-0 h-6 w-16 max-w-full pe-2 text-right text-[10px] sm:pe-4 sm:text-xs">
								All day
							</span>
						</div>
						{days.map((day, i) => (
							<div
								key={day.toString()}
								className="border-border/70 relative flex flex-col gap-1 border-r py-1 last:border-r-0"
								data-today={isToday(day) || undefined}>
								{allDay[i].map((view) => (
									<AllDayItem key={view.event.id} view={view} withTitle={view.shouldShowTitle} />
								))}
							</div>
						))}
					</div>
				</div>
			)}

			<div className="grid flex-1 grid-cols-8 overflow-hidden">
				<HourLabels hours={hours} />
				{days.map((day, dayIndex) => (
					<div
						key={day.toString()}
						className="border-border/70 relative grid auto-cols-fr border-r last:border-r-0"
						data-today={isToday(day) || undefined}>
						<TimeGridColumn
							day={day}
							hours={hours}
							positioned={positioned[dayIndex] ?? []}
							hover
							eventZ="z-10"
							onEventSelect={onEventSelect}
							onEventCreate={onEventCreate}
							onEventUpdated={onEventUpdated}>
							{indicator?.currentTimeVisible && (
								<TimeIndicator position={indicator.currentTimePosition} today={isToday(day)} />
							)}
						</TimeGridColumn>
					</div>
				))}
			</div>
		</div>
	);
}

export function DayView({ currentDate, events, onEventSelect, onEventCreate, onEventUpdated }: ViewProps) {
	const normalized = React.useMemo(() => normalizeCalendarEvents(events), [events]);
	const positioned = React.useMemo(
		() => positioning.processEventsForDay(normalized, currentDate),
		[normalized, currentDate],
	);
	const hours = hoursOf(currentDate);
	const indicator = useCurrentTimeIndicator(currentDate, 'day');
	const allDay = buildAllDayEventViews(currentDate, normalized, startOfDay(currentDate));

	return (
		<div data-slot="day-view" className="border-border/70 flex h-full flex-col border-t">
			{allDay.length > 0 && (
				<div className="border-border/70 bg-muted/50 grid grid-cols-[64px_auto] border-b">
					<div className="border-border/70 relative flex w-16 items-center justify-end border-r">
						<span className="text-muted-foreground/70 flex h-6 w-16 max-w-full items-center justify-center text-[10px] sm:text-xs">
							All day
						</span>
					</div>
					<div className="grid auto-cols-fr grid-flow-row">
						{allDay.map((view) => (
							<div
								key={view.event.id}
								className="border-border/70 relative flex flex-col gap-1 border-r py-1 last:border-r-0">
								<AllDayItem view={view} withTitle />
							</div>
						))}
					</div>
				</div>
			)}
			<div className="grid flex-1 grid-cols-[64px_auto] overflow-hidden">
				<HourLabels hours={hours} />
				<div className="border-border/70 relative grid auto-cols-fr border-r last:border-r-0">
					<TimeGridColumn
						day={currentDate}
						hours={hours}
						positioned={positioned}
						hover
						eventZ="z-20"
						onEventSelect={onEventSelect}
						onEventCreate={onEventCreate}
						onEventUpdated={onEventUpdated}>
						{indicator?.currentTimeVisible && (
							<TimeIndicator position={indicator.currentTimePosition} today={isToday(currentDate)} />
						)}
					</TimeGridColumn>
				</div>
			</div>
		</div>
	);
}

export function AgendaView({ currentDate, events }: Pick<ViewProps, 'currentDate' | 'events'>) {
	const visibleDays = Array.from({ length: AgendaDaysToShow }, (_, i) => addDays(new Date(currentDate), i));
	const buckets = buildDayBuckets(visibleDays, normalizeCalendarEvents(events));
	const days = visibleDays.map((day) => buckets.get(getDayKey(day))).filter((bucket) => bucket !== undefined);
	const hasEvents = days.some((day) => day.events.length > 0);

	return (
		<div className="border-border/70 border-t px-4">
			{!hasEvents ? (
				<div className="flex min-h-[70svh] flex-col items-center justify-center py-16 text-center">
					<CalendarMinus2Icon className="text-primary mb-2 size-8" />
					<h3 className="text-lg font-medium">No events found</h3>
					<p className="text-muted-foreground">There are no events scheduled for this time period.</p>
				</div>
			) : (
				days.map((day) =>
					day.events.length > 0 ? (
						<div key={day.key} className="border-border/70 relative my-12 border-t">
							<span
								className="bg-background absolute -top-3 left-0 flex h-6 items-center pe-4 text-[10px] uppercase data-today:font-medium sm:pe-4 sm:text-xs"
								data-today={isToday(day.date) || undefined}>
								{format(day.date, 'd MMM, EEEE')}
							</span>
							<div className="mt-6 flex flex-col gap-2">
								{day.events.map((event) => (
									<EventItem
										key={event.id}
										view="agenda"
										className="h-fit flex-col items-start gap-1 rounded-sm"
										event={event}
									/>
								))}
							</div>
						</div>
					) : null,
				)
			)}
		</div>
	);
}
