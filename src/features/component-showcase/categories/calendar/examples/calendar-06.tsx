import { CalendarRange } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { useState } from 'react';

const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);

export function Calendar06() {
	const [start, setStart] = useState<Date | undefined>(new Date());
	const [end, setEnd] = useState<Date | undefined>(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000));
	return (
		<div>
			<CardContent className="rounded-2xl border p-0">
				<CalendarRange
					className="[&_button[brncalendarcellbutton]]:rounded-full [&_button[data-range-between]]:rounded-none!"
					startDate={start}
					onStartDateChange={setStart}
					endDate={end}
					onEndDateChange={setEnd}
					min={minDate}
					max={maxDate}
				/>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Custom select range style</p>
		</div>
	);
}
