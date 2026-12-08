import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-picker';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { inputClass } from '@/components/ui/input';
import { Label, labelClass } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectScrollDownButton,
	SelectScrollUpButton,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
	addDays,
	addMonths,
	addWeeks,
	endOfWeek,
	format,
	isSameMonth,
	startOfWeek,
	subMonths,
	subWeeks,
} from 'date-fns';
import { CalendarPlusIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon } from 'lucide-react';
import * as React from 'react';
import { toast } from 'sonner';
import { AgendaDaysToShow, DefaultEventStyle, DefaultTimeOptions, EndHour, StartHour } from './constants';
import type { CalendarEvent, CalendarView, EventColor, EventDuration, TimeOption } from './type';
import { getFormattedTimeValue } from './utils';
import { AgendaView, DayView, MonthView, WeekView } from './views';

type EventForm = {
	id: string | null;
	title: string;
	description: string;
	startDate: Date | undefined;
	endDate: Date | undefined;
	startTime: string | null;
	endTime: string | null;
	isAllDay: boolean;
	location: string;
	color: EventColor;
};

const emptyForm = (): EventForm => ({
	id: null,
	title: '',
	description: '',
	startDate: new Date(),
	endDate: new Date(),
	startTime: null,
	endTime: null,
	isAllDay: false,
	location: '',
	color: DefaultEventStyle[0].value,
});

function defaultTimes(timeOptions: TimeOption[]) {
	const now = new Date();
	const nextHour = new Date(now);
	nextHour.setHours(now.getHours() + 1, 0, 0, 0);
	const end = new Date(nextHour);
	end.setMinutes(30);
	return {
		startTime: timeOptions.find((o) => o.value === getFormattedTimeValue(nextHour))?.value ?? null,
		endTime: timeOptions.find((o) => o.value === getFormattedTimeValue(end))?.value ?? null,
	};
}

function validateRange(form: EventForm): string | null {
	if (!form.startDate || !form.endDate) return null;
	const start = new Date(form.startDate);
	const end = new Date(form.endDate);
	if (!form.isAllDay && form.startTime && form.endTime) {
		const [sh, sm] = form.startTime.split(':').map((n) => Number.parseInt(n, 10));
		const [eh, em] = form.endTime.split(':').map((n) => Number.parseInt(n, 10));
		if (sh < StartHour || sh > EndHour || eh < StartHour || eh > EndHour) {
			return `Selected time must be between ${StartHour}:00 and ${EndHour}:00`;
		}
		start.setHours(sh, sm, 0, 0);
		end.setHours(eh, em, 0, 0);
	}
	if (start > end) return 'End date cannot be before start date';
	return null;
}

export type EventDialogHandle = {
	openDialog(duration: EventDuration, shouldSetDefaultTime?: boolean): void;
	editEvent(event: CalendarEvent): void;
};

export type EventDialogProps = {
	shouldShowButton?: boolean;
	initialStartDate?: Date;
	initialEndDate?: Date;
	timeOptions?: TimeOption[];
	onEventAdded?: (event: CalendarEvent) => void;
	onEventUpdated?: (event: CalendarEvent) => void;
	ref?: React.Ref<EventDialogHandle>;
};

/** Create/edit dialog for calendar events. Can be opened imperatively through `ref`. */
export function EventDialog({
	shouldShowButton = true,
	initialStartDate,
	initialEndDate,
	timeOptions = DefaultTimeOptions,
	onEventAdded,
	onEventUpdated,
	ref,
}: EventDialogProps) {
	const [open, setOpen] = React.useState(false);
	const [mode, setMode] = React.useState<'create' | 'edit'>('create');
	const [form, setForm] = React.useState<EventForm>(() => ({
		...emptyForm(),
		startDate: initialStartDate ?? new Date(),
		endDate: initialEndDate ?? new Date(),
		...defaultTimes(timeOptions),
	}));
	const [touched, setTouched] = React.useState(false);
	const update = <K extends keyof EventForm>(key: K, value: EventForm[K]) => setForm((f) => ({ ...f, [key]: value }));
	const rangeError = validateRange(form);
	const valid = !rangeError && !!form.title && !!form.startDate && !!form.endDate;

	React.useImperativeHandle(ref, () => ({
		openDialog(duration, shouldSetDefaultTime = true) {
			setMode('create');
			setTouched(false);
			const startDate = duration?.startDate ? new Date(duration.startDate) : new Date();
			const endDate = duration?.endDate ? new Date(duration.endDate) : new Date();
			const next: EventForm = {
				...emptyForm(),
				startDate: duration?.startDate,
				endDate: duration?.endDate ?? duration?.startDate,
				startTime: null,
				endTime: null,
			};
			if (shouldSetDefaultTime) Object.assign(next, defaultTimes(timeOptions));
			else {
				next.startTime = timeOptions.find((o) => o.value === getFormattedTimeValue(startDate))?.value ?? null;
				next.endTime = timeOptions.find((o) => o.value === getFormattedTimeValue(endDate))?.value ?? null;
			}
			setForm(next);
			setOpen(true);
		},
		editEvent(event) {
			setMode('edit');
			setTouched(false);
			setForm({
				id: event.id,
				title: event.title,
				description: event.description ?? '',
				startDate: event.start,
				endDate: event.end,
				isAllDay: event.allDay ?? false,
				location: event.location ?? '',
				startTime: event.allDay ? null : getFormattedTimeValue(event.start),
				endTime: event.allDay ? null : getFormattedTimeValue(event.end),
				color: event.color ?? DefaultEventStyle[0].value,
			});
			setOpen(true);
		},
	}));

	const onSubmit = () => {
		if (!valid || !form.startDate || !form.endDate) {
			setTouched(true);
			return;
		}
		const event: CalendarEvent = {
			id: form.id ?? crypto.randomUUID(),
			title: form.title,
			description: form.description,
			start: new Date(form.startDate),
			end: new Date(form.endDate),
			allDay: form.isAllDay,
			location: form.location,
			color: form.color,
		};
		if (!form.isAllDay && form.startTime && form.endTime) {
			const [sh, sm] = form.startTime.split(':').map((n) => Number.parseInt(n, 10));
			const [eh, em] = form.endTime.split(':').map((n) => Number.parseInt(n, 10));
			event.start.setHours(sh, sm);
			event.end.setHours(eh, em);
		}
		if (mode === 'edit') onEventUpdated?.(event);
		else onEventAdded?.(event);
		setOpen(false);
	};

	const timeSelect = (id: string, value: string | null, onChange: (v: string) => void) => (
		<Select value={value ?? undefined} onValueChange={onChange}>
			<SelectTrigger id={id} className="h-9 w-full">
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="max-h-60 overflow-auto">
				<SelectScrollUpButton />
				<SelectGroup>
					{timeOptions.map((timeOption) => (
						<SelectItem key={timeOption.value} value={timeOption.value} className="gap-2">
							<span className="text-foreground text-sm">{timeOption.label}</span>
						</SelectItem>
					))}
				</SelectGroup>
				<SelectScrollDownButton />
			</SelectContent>
		</Select>
	);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			{shouldShowButton && (
				<DialogTrigger asChild>
					<Button size="sm" className="flex items-center gap-2">
						<PlusIcon />
						<span className="hidden sm:inline">New Event</span>
					</Button>
				</DialogTrigger>
			)}
			<DialogContent className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg p-0 sm:max-h-[min(900px,90vh)] sm:max-w-100 sm:min-w-100">
				<ScrollArea className="max-h-[inherit]">
					<div className="p-6">
						<div className="mb-4 flex flex-col gap-2">
							<div className="flex size-11 items-center justify-center rounded-full border">
								<CalendarPlusIcon className="size-4" />
							</div>
							<div className="flex flex-col gap-1">
								<DialogTitle className="text-lg leading-none font-semibold">
									{mode === 'create' ? 'Create new event' : 'Edit event'}
								</DialogTitle>
							</div>
						</div>
						<form onSubmit={(e) => e.preventDefault()}>
							<div className="flex flex-col gap-4">
								<div className="flex flex-col gap-2">
									<Label htmlFor="title" className="text-sm">
										Title
									</Label>
									<input
										id="title"
										className={cn(inputClass, 'h-9 w-full')}
										type="text"
										placeholder="Event title"
										aria-invalid={touched && !form.title ? true : undefined}
										value={form.title}
										onChange={(e) => update('title', e.target.value)}
									/>
								</div>
								<div className="flex flex-col gap-2">
									<Label htmlFor="description" className="text-sm">
										Description
									</Label>
									<textarea
										id="description"
										className={cn(inputClass, 'min-h-20 w-full')}
										value={form.description}
										onChange={(e) => update('description', e.target.value)}
									/>
								</div>
								<div className="flex flex-row justify-between gap-4">
									<div className="flex flex-1 flex-col gap-4">
										<div className="flex w-full flex-col gap-2 text-sm">
											<Label htmlFor="start-date" className="text-sm">
												Start date
											</Label>
											<DatePicker
												buttonId="start-date"
												className="h-9 w-full"
												placeholder="Pick start date"
												autoCloseOnSelect
												date={form.startDate}
												onDateChange={(d) => update('startDate', d)}
											/>
										</div>
										<div className="flex w-full flex-col gap-2 text-sm">
											<Label htmlFor="end-date" className="text-sm">
												End date
											</Label>
											<DatePicker
												buttonId="end-date"
												className="h-9 w-full"
												placeholder="Pick end date"
												autoCloseOnSelect
												date={form.endDate}
												onDateChange={(d) => update('endDate', d)}
											/>
										</div>
									</div>
									{!form.isAllDay && (
										<div className="flex flex-col gap-4">
											<div className="flex w-full flex-col gap-2 text-sm">
												<Label htmlFor="start-time" className="h-5 text-sm">
													Start time
												</Label>
												{timeSelect('start-time', form.startTime, (v) => update('startTime', v))}
											</div>
											<div className="flex w-full flex-col gap-2 text-sm">
												<Label htmlFor="end-time" className="h-5 text-sm">
													End time
												</Label>
												{timeSelect('end-time', form.endTime, (v) => update('endTime', v))}
											</div>
										</div>
									)}
								</div>
								{rangeError && (
									<div className="bg-destructive/15 text-destructive rounded-md px-3 py-2 text-sm">{rangeError}</div>
								)}
								<Label
									htmlFor="is-default"
									className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
									<Checkbox
										id="is-default"
										className="border-input"
										checked={form.isAllDay}
										onCheckedChange={(v) => update('isAllDay', v === true)}
									/>
									All day
								</Label>
								<Label className="flex flex-col items-start gap-2 text-sm">
									Location
									<input
										className={cn(inputClass, 'h-9 w-full')}
										type="text"
										value={form.location}
										onChange={(e) => update('location', e.target.value)}
									/>
								</Label>
								<div className="flex flex-1 flex-col">
									<span className={cn(labelClass, 'flex-1')}>Tags</span>
									<div className="flex-1">
										<RadioGroup
											className="mt-2 flex gap-2 rounded-md"
											value={form.color}
											onValueChange={(v) => update('color', v as EventColor)}>
											{DefaultEventStyle.map((item) => (
												<label key={item.value} htmlFor={`event-color-${item.value}`}>
													<RadioGroupItem
														className="gap-x-0"
														id={`event-color-${item.value}`}
														value={item.value}
														aria-label={item.label}>
														<div className="relative inline-flex size-6 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
															<div className="bg-primary-foreground absolute inset-0 scale-0 rounded-full transition-transform duration-100 ease-out group-data-[state=checked]:scale-[30%] motion-reduce:transition-none" />
															<div
																className={cn(
																	'ring-offset-background group-focus-visible:ring-ring aspect-square rounded-full border group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50',
																	item.bgClass,
																)}
															/>
														</div>
													</RadioGroupItem>
												</label>
											))}
										</RadioGroup>
									</div>
								</div>
								<div className="flex justify-end gap-2">
									<Button type="button" onClick={() => setOpen(false)} variant="outline" size="sm">
										Cancel
									</Button>
									<Button type="button" size="sm" onClick={onSubmit}>
										{mode === 'create' ? 'Create' : 'Save'}
									</Button>
								</div>
							</div>
						</form>
					</div>
				</ScrollArea>
			</DialogContent>
		</Dialog>
	);
}

export type EventCalendarProps = {
	initialView?: CalendarView;
	events?: CalendarEvent[];
	onEventUpdate?: (event: CalendarEvent) => void;
	onEventAdded?: (event: CalendarEvent) => void;
	onEventDelete?: (eventId: string) => void;
	className?: string;
};

/** Month / week / day / agenda event calendar with drag & drop and a create/edit dialog. */
export function EventCalendar({
	initialView = 'month',
	events = [],
	onEventUpdate,
	onEventAdded,
	className,
}: EventCalendarProps) {
	const [currentDate, setCurrentDate] = React.useState(() => new Date());
	const [view, setView] = React.useState<CalendarView>(initialView);
	const dialogRef = React.useRef<EventDialogHandle>(null);

	React.useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (!event.ctrlKey) return;
			const map: Record<string, CalendarView> = { m: 'month', w: 'week', d: 'day', a: 'agenda' };
			const next = map[event.key.toLowerCase()];
			if (next) {
				setView(next);
				event.preventDefault();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	const viewTitle = (() => {
		if (view === 'week') {
			const start = startOfWeek(currentDate, { weekStartsOn: 0 });
			const end = endOfWeek(currentDate, { weekStartsOn: 0 });
			return isSameMonth(start, end)
				? format(start, 'MMMM yyyy')
				: `${format(start, 'MMM')} - ${format(end, 'MMM yyyy')}`;
		}
		if (view === 'agenda') {
			const end = addDays(currentDate, AgendaDaysToShow - 1);
			return isSameMonth(currentDate, end)
				? format(currentDate, 'MMMM yyyy')
				: `${format(currentDate, 'MMM')} - ${format(end, 'MMM yyyy')}`;
		}
		return format(currentDate, 'MMMM yyyy');
	})();

	const step = (direction: 1 | -1) => {
		if (view === 'month') setCurrentDate(direction > 0 ? addMonths(currentDate, 1) : subMonths(currentDate, 1));
		else if (view === 'week') setCurrentDate(direction > 0 ? addWeeks(currentDate, 1) : subWeeks(currentDate, 1));
		else if (view === 'day') setCurrentDate(addDays(currentDate, direction));
		else setCurrentDate(addDays(currentDate, direction * AgendaDaysToShow));
	};

	const handleEventUpdate = (updatedEvent: CalendarEvent) => {
		onEventUpdate?.(updatedEvent);
		toast(`Event "${updatedEvent.title}" moved`, {
			description: format(new Date(updatedEvent.start), 'MMM d, yyyy'),
			position: 'bottom-left',
		});
	};
	const handleEventSelect = (event: CalendarEvent) => dialogRef.current?.editEvent(event);
	const handleEventCreateFromCalendar = (duration: EventDuration) => {
		if (!duration.startDate) {
			toast.error('Invalid start time for new event');
			return;
		}
		dialogRef.current?.openDialog(duration, view === 'month');
	};
	const viewProps = {
		currentDate,
		events,
		onEventUpdated: handleEventUpdate,
		onEventCreate: handleEventCreateFromCalendar,
		onEventSelect: handleEventSelect,
	};

	return (
		<div className={cn('w-full', className)}>
			<div className="flex flex-col rounded-lg border has-data-[slot=month-view]:flex-1">
				<div className="flex items-center justify-between p-2 sm:p-4">
					<div className="flex items-center justify-start gap-1 sm:gap-4">
						<Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
							Today
						</Button>
						<div className="flex items-center sm:gap-2">
							<Button variant="ghost" size="icon" className="size-9" aria-label="Previous" onClick={() => step(-1)}>
								<ChevronLeftIcon className="size-6" />
							</Button>
							<Button variant="ghost" size="icon" className="size-9" aria-label="Next" onClick={() => step(1)}>
								<ChevronRightIcon className="size-6" />
							</Button>
						</div>
						<h2 className="text-sm font-semibold sm:text-lg md:text-xl">
							{view === 'day' ? (
								<>
									<span className="min-[480px]:hidden" aria-hidden="true">
										{format(currentDate, 'MMM d, yyyy')}
									</span>
									<span className="max-[479px]:hidden md:hidden" aria-hidden="true">
										{format(currentDate, 'MMMM d, yyyy')}
									</span>
									<span className="max-md:hidden">{format(currentDate, 'EEE MMMM d, yyyy')}</span>
								</>
							) : (
								viewTitle
							)}
						</h2>
					</div>
					<div className="flex items-center gap-2">
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button className="flex gap-2" variant="outline" size="sm">
									{view.charAt(0).toUpperCase() + view.slice(1)}
									<ChevronDownIcon />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent>
								<DropdownMenuGroup>
									{(['month', 'week', 'day', 'agenda'] as const).map((v) => (
										<DropdownMenuItem key={v} onClick={() => setView(v)}>
											{v.charAt(0).toUpperCase() + v.slice(1)}
											<DropdownMenuShortcut>Ctrl+{v.charAt(0).toUpperCase()}</DropdownMenuShortcut>
										</DropdownMenuItem>
									))}
								</DropdownMenuGroup>
							</DropdownMenuContent>
						</DropdownMenu>
						<EventDialog
							ref={dialogRef}
							shouldShowButton={false}
							onEventAdded={(event) => onEventAdded?.(event)}
							onEventUpdated={handleEventUpdate}
						/>
					</div>
				</div>
				<div className="flex flex-1 flex-col">
					{view === 'month' && <MonthView {...viewProps} />}
					{view === 'week' && <WeekView {...viewProps} />}
					{view === 'day' && <DayView {...viewProps} />}
					{view === 'agenda' && <AgendaView currentDate={currentDate} events={events} />}
				</div>
			</div>
		</div>
	);
}
