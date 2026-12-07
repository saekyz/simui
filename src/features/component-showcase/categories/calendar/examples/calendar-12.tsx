import { Calendar } from '@/components/ui/calendar';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { format, isValid, parse } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import * as React from 'react';
import { useState } from 'react';

export function Calendar12() {
	const [dateValue, setDateValue] = useState(() => format(new Date(), 'yyyy-MM-dd'));
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

	function onDateInput(event: React.ChangeEvent<HTMLInputElement>): void {
		const raw = event.target.value;
		setDateValue(raw);
		if (!raw) return;
		const parsed = parse(raw, 'yyyy-MM-dd', new Date());
		if (isValid(parsed)) setSelectedDate(parsed);
	}

	function onCalendarChange(date: Date | undefined): void {
		setSelectedDate(date);
		if (date) setDateValue(format(date, 'yyyy-MM-dd'));
	}
	return (
		<div>
			<div className="relative flex flex-col items-center overflow-hidden rounded-2xl border">
				<Calendar className="border-none" date={selectedDate} onDateChange={onCalendarChange} />
				<div className="flex w-full items-center gap-2 border-t p-3">
					<Label className="shrink-0 text-xs" htmlFor="date-input-12">
						Enter date
					</Label>
					<InputGroup>
						<InputGroupInput
							className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
							id="date-input-12"
							type="date"
							value={dateValue}
							onChange={onDateInput}
						/>
						<InputGroupAddon>
							<CalendarIcon />
						</InputGroupAddon>
					</InputGroup>
				</div>
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Date input</p>
		</div>
	);
}
