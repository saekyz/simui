import { Calendar } from '@/components/ui/calendar';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { ClockIcon } from 'lucide-react';
import { useState } from 'react';

export function Calendar13() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	return (
		<div>
			<div className="relative flex flex-col items-center overflow-hidden rounded-2xl border">
				<Calendar className="border-none" date={selectedDate} onDateChange={setSelectedDate} />
				<div className="flex w-full items-center gap-2 border-t p-3">
					<Label className="shrink-0 text-xs" htmlFor="time-input-13">
						Enter time
					</Label>
					<InputGroup>
						<InputGroupInput
							className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
							id="time-input-13"
							type="time"
							defaultValue="13:00:00"
						/>
						<InputGroupAddon>
							<ClockIcon />
						</InputGroupAddon>
					</InputGroup>
				</div>
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Time input</p>
		</div>
	);
}
