import { CalendarMulti } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { useState } from 'react';

const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);

export function Calendar04() {
	const [selectedDates, setSelectedDates] = useState([new Date()]);
	return (
		<div>
			<CardContent className="rounded-2xl border p-0">
				<CalendarMulti
					dates={selectedDates}
					onDatesChange={setSelectedDates}
					min={minDate}
					max={maxDate}
					minSelection={2}
					maxSelection={6}
				/>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Multiple day selection</p>
		</div>
	);
}
