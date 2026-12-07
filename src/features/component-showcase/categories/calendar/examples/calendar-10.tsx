import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { addDays } from 'date-fns';
import { useState } from 'react';

export function Calendar10() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(addDays(new Date(), -28));
	const [month, setMonth] = useState(selectedDate);
	function setCurrentMonth(): void {
		const newDate = new Date();
		setMonth(newDate);
	}
	return (
		<div>
			<CardContent className="relative rounded-2xl border p-3">
				<Calendar
					className="border-none p-0 pb-3"
					date={selectedDate}
					onDateChange={setSelectedDate}
					defaultFocusedDate={month}
				/>
				<Button variant="outline" size="sm" onClick={() => setCurrentMonth()}>
					Current Month
				</Button>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">With button</p>
		</div>
	);
}
