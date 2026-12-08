import { Button } from '@/components/ui/button';
import { CalendarRange } from '@/components/ui/calendar';
import { endOfMonth, endOfYear, startOfMonth, startOfYear, subDays, subMonths, subYears } from 'date-fns';
import { useState } from 'react';

interface DateRange {
	from: Date;
	to: Date;
}
const today = new Date();
const todayRange: DateRange = {
	from: new Date(),
	to: new Date(),
};

export function Calendar16() {
	const yesterday: DateRange = {
		from: subDays(today, 1),
		to: subDays(today, 1),
	};
	const last7Days: DateRange = {
		from: subDays(today, 6),
		to: today,
	};
	const last30Days: DateRange = {
		from: subDays(today, 29),
		to: today,
	};
	const monthToDate: DateRange = {
		from: startOfMonth(today),
		to: today,
	};
	const lastMonth: DateRange = {
		from: startOfMonth(subMonths(today, 1)),
		to: endOfMonth(subMonths(today, 1)),
	};
	const yearToDate: DateRange = {
		from: startOfYear(today),
		to: today,
	};
	const lastYear: DateRange = {
		from: startOfYear(subYears(today, 1)),
		to: endOfYear(subYears(today, 1)),
	};
	const [selectedDate, setSelectedDate] = useState<DateRange>(last7Days);
	return (
		<div>
			<div className="relative flex flex-col overflow-hidden rounded-2xl border sm:flex-row">
				<div className="flex size-full flex-1 items-start gap-2 max-sm:order-1 max-sm:border-t sm:border-r">
					<div className="grid w-full gap-0.5 p-3">
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(todayRange)}>
							Today
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(yesterday)}>
							Yesterday
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(last7Days)}>
							Last 7 days
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(last30Days)}>
							Last 30 days
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(monthToDate)}>
							Month to date
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(lastMonth)}>
							Last month
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(yearToDate)}>
							Year to date
						</Button>
						<Button
							className="w-full justify-start"
							size="sm"
							variant="ghost"
							onClick={() => setSelectedDate(lastYear)}>
							Last year
						</Button>
					</div>
				</div>
				<CalendarRange className="border-none" startDate={selectedDate.from} endDate={selectedDate.to} />
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Range calendar with presets</p>
		</div>
	);
}
