import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoTime } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { format } from 'date-fns';
import { ChevronLeftIcon, ChevronRightIcon, PlusIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

interface CalendarEvent {
	id: string;
	eventName: string;
	time: string;
	date: Date;
	category: { value: string; label: string; bgClass: string; textClass: string; dotClass: string; badgeClass: string };
}

interface ColorOption {
	value: string;
	label: string;
	textClass: string;
	dotClass: string;
	badgeClass: string;
	bgClass: string;
}

interface EventFormModel {
	eventName: string;
	time: string;
	category: {
		value: string;
		label: string;
		bgClass: string;
		textClass: string;
		dotClass: string;
		badgeClass: string;
	} | null;
}

export const DefaultEventStyle = [
	{
		value: 'sky',
		label: 'Sky',
		bgClass: 'bg-sky-400 data-[state=checked]:bg-sky-400 border-sky-400 data-[state=checked]:border-sky-400',
	},
	{
		value: 'amber',
		label: 'Amber',
		bgClass: 'bg-amber-400 data-[state=checked]:bg-amber-400 border-amber-400 data-[state=checked]:border-amber-400',
	},
	{
		value: 'violet',
		label: 'Violet',
		bgClass:
			'bg-violet-400 data-[state=checked]:bg-violet-400 border-violet-400 data-[state=checked]:border-violet-400',
	},
	{
		value: 'rose',
		label: 'Rose',
		bgClass: 'bg-rose-400 data-[state=checked]:bg-rose-400 border-rose-400 data-[state=checked]:border-rose-400',
	},
	{
		value: 'emerald',
		label: 'Emerald',
		bgClass:
			'bg-emerald-400 data-[state=checked]:bg-emerald-400 border-emerald-400 data-[state=checked]:border-emerald-400',
	},
	{
		value: 'orange',
		label: 'Orange',
		bgClass:
			'bg-orange-400 data-[state=checked]:bg-orange-400 border-orange-400 data-[state=checked]:border-orange-400',
	},
];
const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);
const timeMask: MaskitoOptions = maskitoTime({ mode: 'HH:MM' });
const colorOptions: ColorOption[] = [
	{
		value: 'meeting',
		label: 'Meeting',
		textClass: 'text-sm text-sky-400',
		dotClass: 'bg-sky-400',
		badgeClass: 'bg-sky-400/10! text-sky-600!',
		bgClass: 'bg-sky-400 data-[state=checked]:bg-sky-400 border-sky-400 data-[state=checked]:border-sky-400',
	},
	{
		value: 'personal',
		label: 'Personal',
		textClass: 'text-sm text-amber-400',
		dotClass: 'bg-amber-400',
		badgeClass: 'bg-amber-400/10! text-amber-600!',
		bgClass: 'bg-amber-400 data-[state=checked]:bg-amber-400 border-amber-400 data-[state=checked]:border-amber-400',
	},
	{
		value: 'work',
		label: 'Work',
		textClass: 'text-sm text-violet-400',
		dotClass: 'bg-violet-400',
		badgeClass: 'bg-violet-400/10! text-violet-600!',
		bgClass:
			'bg-violet-400 data-[state=checked]:bg-violet-400 border-violet-400 data-[state=checked]:border-violet-400',
	},
	{
		value: 'review',
		label: 'Review',
		textClass: 'text-sm text-rose-400',
		dotClass: 'bg-rose-400',
		badgeClass: 'bg-rose-400/10! text-rose-600!',
		bgClass: 'bg-rose-400 data-[state=checked]:bg-rose-400 border-rose-400 data-[state=checked]:border-rose-400',
	},
	{
		value: 'focus',
		label: 'Focus',
		textClass: 'text-sm text-emerald-400',
		dotClass: 'bg-emerald-400',
		badgeClass: 'bg-emerald-400/10! text-emerald-600!',
		bgClass:
			'bg-emerald-400 data-[state=checked]:bg-emerald-400 border-emerald-400 data-[state=checked]:border-emerald-400',
	},
];
const calendarClass = cn(
	'border-none px-0 [--cell-size:--spacing(12)]',
	'[&_thead]:border-b [&_thead_th]:pb-2',
	'[&_div:has(+_table)]:hidden',
);

export function Card15() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [focusedDate, setFocusedDate] = useState(new Date());
	const [mode, setMode] = useState<'edit' | 'view'>('view');
	const [submitted, setSubmitted] = useState(false);
	const [events, setEvents] = useState<CalendarEvent[]>([
		{
			id: '1',
			eventName: 'Coffee with mentor',
			time: '10:00',
			date: new Date(),
			category: {
				value: 'personal',
				label: 'Personal',
				textClass: 'text-sm text-amber-400',
				dotClass: 'bg-amber-400',
				badgeClass: 'bg-amber-400/10!',
				bgClass:
					'bg-amber-400 data-[state=checked]:bg-amber-400 border-amber-400 data-[state=checked]:border-amber-400',
			},
		},
	]);
	const [_eventModel, setEventModel] = useState<EventFormModel>({
		eventName: '',
		time: '',
		category: null,
	});
	const maskitoRef = useMaskito({ options: timeMask });
	const selectedDateEvents = (() => {
		const selected = selectedDate;
		if (!selected) return [];
		return events.filter((event) => event.date.toDateString() === selected.toDateString());
	})();
	function tagColor(color: string): string {
		return cn(
			'ring-offset-background group-focus-visible:ring-ring aspect-square rounded-full border group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50 group-focus-visible:ring-2 group-focus-visible:ring-offset-2',
			color,
		);
	}
	function selectCategory(category: ColorOption): void {
		setEventModel((model) => ({ ...model, category }));
	}
	function setCurrentMonth(): void {
		const newDate = new Date();
		setSelectedDate(newDate);
		setFocusedDate(newDate);
	}
	function jumpToPreviousMonth(): void {
		const newDate = new Date(focusedDate);
		newDate.setMonth(newDate.getMonth() - 1);
		setFocusedDate(newDate);
	}
	function jumpToNextMonth(): void {
		const newDate = new Date(focusedDate);
		newDate.setMonth(newDate.getMonth() + 1);
		setFocusedDate(newDate);
	}
	function cancelEdit(): void {
		setSubmitted(false);
		setEventModel({ eventName: '', time: '', category: null });
		setMode('view');
	}
	function onSubmit(): void {
		setSubmitted(true);
		const model = _eventModel;
		if (!model.eventName || !model.time || !model.category || !selectedDate) return;
		setEvents((events) => [
			...events,
			{
				id: crypto.randomUUID(),
				eventName: model.eventName,
				time: model.time,
				date: selectedDate,
				category: model.category!,
			},
		]);
		setSubmitted(false);
		setEventModel({ eventName: '', time: '', category: null });
		setMode('view');
	}
	return (
		<div>
			<section className="bg-muted flex flex-col gap-4 rounded-2xl p-1.5 pt-0 shadow-none">
				<CardHeader className="flex w-full items-center justify-between px-4 pt-4">
					<CardTitle>{format(selectedDate ?? focusedDate, 'MMM yyyy')}</CardTitle>
					<div className="flex items-center gap-1">
						<Button className="rounded-full" variant="outline" size="sm" onClick={() => setCurrentMonth()}>
							Today
						</Button>
						<Button className="rounded-full" variant="outline" size="icon-sm" onClick={() => jumpToPreviousMonth()}>
							<ChevronLeftIcon />
						</Button>
						<Button className="rounded-full" variant="outline" size="icon-sm" onClick={() => jumpToNextMonth()}>
							<ChevronRightIcon />
						</Button>
					</div>
				</CardHeader>
				<CardContent className="bg-background rounded-xl px-3">
					<Calendar
						className={cn(calendarClass)}
						date={selectedDate}
						onDateChange={setSelectedDate}
						min={minDate}
						max={maxDate}
						defaultFocusedDate={focusedDate}
					/>
					<div className="flex w-full flex-col items-start justify-center gap-2 border-t py-3">
						<div className="text-muted-foreground text-sm">{format(selectedDate ?? focusedDate, 'EEEE, MMM dd')}</div>
						<div className="flex w-full flex-col gap-2">
							{selectedDateEvents.length ? (
								selectedDateEvents.map((event) => (
									<div key={event.id} className="event-enter flex flex-row items-center justify-between px-0.5 py-1">
										<div className="flex items-center gap-2 text-sm">
											<div className={cn('size-2 rounded-full ' + event.category.dotClass)} />
											<span className="text-muted-foreground/80 text-xs">{event.time}</span>
											<span className="text-base">{event.eventName}</span>
										</div>
										<Badge className={cn(event.category.badgeClass)} variant="secondary">
											{event.category.label}
										</Badge>
									</div>
								))
							) : (
								<p className="text-muted-foreground px-0.5 text-xs">No events for this day.</p>
							)}
							<div
								className={cn(
									'grid transition-[grid-template-rows] duration-200 ease-out',
									mode === 'edit' ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]',
								)}>
								<div className="overflow-hidden">
									<Button
										className="group/add w-full justify-start ps-1"
										variant="ghost"
										onClick={() => setMode('edit')}>
										<span className="bg-secondary group-hover/add:bg-primary text-accent-foreground me-2 flex size-5 items-center justify-center rounded-full group-hover/add:text-white">
											<PlusIcon className="size-4" />
										</span>{' '}
										Add event
									</Button>
								</div>
							</div>
							<div
								className={cn(
									'grid transition-[grid-template-rows] duration-280 ease-[cubic-bezier(0.215,0.61,0.355,1)]',
									mode === 'edit' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
								)}>
								<div className="overflow-hidden">
									<div className="flex flex-col -space-y-px rounded-md border shadow-xs">
										<div className="z-10 flex w-full flex-row -space-x-px">
											<Input
												className="w-full flex-1 rounded-none rounded-tl-md border-none text-sm shadow-none focus-visible:z-10"
												type="text"
												placeholder="What's on?"
												value={_eventModel.eventName}
												onChange={(e) => setEventModel((m) => ({ ...m, eventName: e.target.value }))}
												aria-invalid={(submitted && !_eventModel.eventName) || undefined}
											/>
											<Separator className="bg-border" orientation="vertical" />
											<Input
												className="w-20 rounded-none rounded-tr-md border-none text-sm shadow-none focus-visible:z-10"
												type="text"
												placeholder="--:--"
												ref={maskitoRef}
												value={_eventModel.time}
												onInput={(e) => {
													const time = e.currentTarget.value;
													setEventModel((m) => ({ ...m, time }));
												}}
												aria-invalid={(submitted && !_eventModel.time) || undefined}
											/>
										</div>
										<div className="bg-muted flex w-full justify-between rounded-b-md p-2">
											<div className="flex items-center gap-2">
												<RadioGroup
													className="flex gap-1 rounded-md"
													value={_eventModel.category?.value ?? ''}
													onValueChange={(value) => {
														const option = colorOptions.find((o) => o.value === value);
														if (option) selectCategory(option);
													}}
													aria-invalid={(submitted && !_eventModel.category) || undefined}>
													{colorOptions.map((item) => (
														<Label key={item.value} htmlFor={item.value}>
															<RadioGroupItem className="gap-x-0" id={item.value} value={item.value}>
																<div className="relative inline-flex size-6">
																	<div className="bg-primary-foreground absolute inset-0 scale-0 rounded-full transition-transform duration-100 ease-out group-data-[state=checked]:scale-[30%]" />
																	<div
																		className={cn(tagColor(item.bgClass))}
																		data-state={_eventModel.category?.value === item.value ? 'checked' : null}
																	/>
																</div>
															</RadioGroupItem>
														</Label>
													))}
												</RadioGroup>
												<span className={cn(_eventModel.category?.textClass)}>{_eventModel.category?.label}</span>
											</div>
											<div className="flex items-center gap-1">
												<Button className="rounded-full" variant="ghost" size="icon-sm" onClick={() => cancelEdit()}>
													<XIcon />
												</Button>
												<Button className="rounded-full" size="sm" onClick={() => onSubmit()}>
													Add
												</Button>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</CardContent>
			</section>
		</div>
	);
}
