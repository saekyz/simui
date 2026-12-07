import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { useState } from 'react';

interface TimeSlot {
	available: boolean;
	time: string;
}
const timeSlots: TimeSlot[] = [
	{ available: false, time: '09:00' },
	{ available: false, time: '09:30' },
	{ available: true, time: '10:00' },
	{ available: true, time: '10:30' },
	{ available: true, time: '11:00' },
	{ available: true, time: '11:30' },
	{ available: false, time: '12:00' },
	{ available: true, time: '12:30' },
	{ available: true, time: '13:00' },
	{ available: true, time: '13:30' },
	{ available: true, time: '14:00' },
	{ available: false, time: '14:30' },
	{ available: false, time: '15:00' },
	{ available: true, time: '15:30' },
	{ available: true, time: '16:00' },
	{ available: true, time: '16:30' },
	{ available: true, time: '17:00' },
	{ available: true, time: '17:30' },
];

export function Calendar14() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [selectedTime, setSelectedTime] = useState('');
	return (
		<div>
			<div className="relative flex flex-col items-start overflow-hidden rounded-2xl border sm:flex-row">
				<Calendar className="border-none" date={selectedDate} onDateChange={setSelectedDate} />
				<div className="flex h-full w-full flex-1 flex-col items-start gap-2 max-sm:border-t sm:border-l">
					<p className="px-3 pt-3 text-sm font-medium">{format(selectedDate!, 'EEE, dd')}</p>
					<ScrollArea className="h-40 w-full sm:h-72 sm:w-40">
						<div className="grid gap-1.5 px-4 pb-2 max-sm:grid-cols-2">
							{timeSlots.map((timeslot, index) => (
								<Button
									key={timeslot.time}
									size="sm"
									disabled={!timeslot.available}
									variant={timeslot.time === selectedTime ? 'default' : 'outline'}
									onClick={() => setSelectedTime(timeslot.time)}>
									{timeslot.time}
								</Button>
							))}
						</div>
					</ScrollArea>
				</div>
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Appointment picker</p>
		</div>
	);
}
