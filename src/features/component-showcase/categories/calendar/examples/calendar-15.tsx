import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { subDays, subMonths, subYears } from 'date-fns';
import { useState } from 'react';

const today = new Date();

export function Calendar15() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const yesterday = subDays(today, 1);
	const lastWeek = subDays(today, 7);
	const lastMonth = subMonths(today, 1);
	const lastYear = subYears(today, 1);
	return (
		<div>
			<div className="relative flex flex-col overflow-hidden rounded-2xl border sm:flex-row">
				<div className="flex flex-1 items-start gap-2 max-sm:order-1 max-sm:border-t sm:border-r">
					<div className="grid w-full gap-0.5 p-3">
						<Button className="w-full justify-start" size="sm" variant="ghost" onClick={() => setSelectedDate(today)}>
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
							onClick={() => setSelectedDate(lastWeek)}>
							Last week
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
							onClick={() => setSelectedDate(lastYear)}>
							Last year
						</Button>
					</div>
				</div>
				<Calendar className="border-none" date={selectedDate} onDateChange={setSelectedDate} />
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Calendar with presets</p>
		</div>
	);
}
