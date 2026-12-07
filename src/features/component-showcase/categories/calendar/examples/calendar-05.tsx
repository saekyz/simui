import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { useState } from 'react';

const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);

export function Calendar05() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	return (
		<div>
			<CardContent className="rounded-2xl border p-0">
				<Calendar
					className="[&_button[brncalendarcellbutton]]:rounded-full!"
					date={selectedDate}
					onDateChange={setSelectedDate}
					min={minDate}
					max={maxDate}
				/>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Custom select day style</p>
		</div>
	);
}
