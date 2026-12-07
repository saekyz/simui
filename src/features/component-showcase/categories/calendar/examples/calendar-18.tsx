import { Button } from '@/components/ui/button';
import { CalendarRange } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { addDays } from 'date-fns';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';

const baseCalendarClass =
	'[&_button[brncalendarnextbutton]]:opacity-0! [&_button[brncalendarpreviousbutton]]:opacity-0! border-none [&_[data-outside]]:hidden bg-transparent';

export function Calendar18() {
	const [start, setStart] = useState<Date | undefined>(new Date());
	const [end, setEnd] = useState<Date | undefined>(addDays(new Date(), 5));
	const [focusedDate, setFocusedDate] = useState(new Date());
	const firstMonthDate = focusedDate;
	const secondMonthDate = (() => {
		const date = new Date(focusedDate);
		date.setMonth(date.getMonth() + 1);
		return date;
	})();
	const thirdMonthDate = (() => {
		const date = new Date(focusedDate);
		date.setMonth(date.getMonth() + 2);
		return date;
	})();
	const firstMonthClass = getMonthClass(firstMonthDate);
	const secondMonthClass = getMonthClass(secondMonthDate);
	const thirdMonthClass = getMonthClass(thirdMonthDate);
	function getMonthClass(monthDate: Date): string {
		const hideRangeEnd =
			monthDate?.getMonth() !== end?.getMonth()
				? '[&_button[data-range-end]]:hidden! [&_td:has([data-range-end])]:after:hidden!'
				: '';
		const hideRangeStart =
			monthDate?.getMonth() !== start?.getMonth()
				? '[&_button[data-range-start]]:hidden! [&_td:has([data-range-start])]:after:hidden!'
				: '';
		return cn(baseCalendarClass, hideRangeEnd, hideRangeStart);
	}
	function jumpToPreviousMonth(): void {
		const newDate = new Date(focusedDate);
		newDate.setMonth(newDate.getMonth() - 3);
		setFocusedDate(newDate);
	}
	function jumpToNextMonth(): void {
		const newDate = new Date(focusedDate);
		newDate.setMonth(newDate.getMonth() + 3);
		setFocusedDate(newDate);
	}
	return (
		<div>
			<div className="relative flex flex-col overflow-hidden rounded-2xl border sm:flex-row">
				<div className="absolute top-0 z-10 flex w-full items-center justify-between px-3.5 pt-4">
					<Button variant="outline" size="icon-xs" onClick={() => jumpToPreviousMonth()}>
						<ChevronLeftIcon />
					</Button>
					<Button variant="outline" size="icon-xs" onClick={() => jumpToNextMonth()}>
						<ChevronRightIcon />
					</Button>
				</div>
				<CalendarRange
					className={cn(firstMonthClass)}
					startDate={start}
					onStartDateChange={setStart}
					endDate={end}
					onEndDateChange={setEnd}
					defaultFocusedDate={firstMonthDate}
				/>
				<Separator className="hidden sm:block" orientation="vertical" />
				<Separator className="sm:hidden" />
				<CalendarRange
					className={cn(secondMonthClass)}
					startDate={start}
					onStartDateChange={setStart}
					endDate={end}
					onEndDateChange={setEnd}
					defaultFocusedDate={secondMonthDate}
				/>
				<Separator className="hidden sm:block" orientation="vertical" />
				<Separator className="sm:hidden" />
				<CalendarRange
					className={cn(thirdMonthClass)}
					startDate={start}
					onStartDateChange={setStart}
					endDate={end}
					onEndDateChange={setEnd}
					defaultFocusedDate={thirdMonthDate}
				/>
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Three months calendar</p>
		</div>
	);
}
