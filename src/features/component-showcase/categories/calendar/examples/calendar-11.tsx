import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { addDays } from 'date-fns';
import { useState } from 'react';

export function Calendar11() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(addDays(new Date(), -38));
	function setCurrentMonth(): void {
		const newDate = new Date();
		setSelectedDate(newDate);
	}
	return (
		<div>
			<CardContent className="relative rounded-2xl border p-3">
				<Calendar className="border-none p-0 pb-3" date={selectedDate} onDateChange={setSelectedDate} />
				<Button variant="outline" size="sm" onClick={() => setCurrentMonth()}>
					Today
				</Button>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">With button</p>
		</div>
	);
}
