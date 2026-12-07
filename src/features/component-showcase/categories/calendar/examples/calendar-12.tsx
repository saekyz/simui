import { Calendar } from '@/components/ui/calendar';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { format, isValid, parse } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import * as React from 'react';
import { useEffect, useState } from 'react';

interface DateModel {
	date: string;
}

export function Calendar12() {
	const [dateModel, setDateModel] = useState<DateModel>({
		date: format(new Date(), 'yyyy-MM-dd'),
	});
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const dateForm = form(dateModel, (schema) => {
		required(schema.date, { message: 'Date is required' });
	});
	function onDateInput(event: React.SyntheticEvent): void {
		const value = (event.target as HTMLInputElement).value;
		setDateModel((m) => ({ ...m, date: value }));
	}
	useEffect(() => {
		// TODO constructor

		effect(() => {
			const raw = dateForm.date().value();
			if (!raw) return;
			const parsed = parse(raw, 'yyyy-MM-dd', new Date());
			if (isValid(parsed)) {
				untracked(() => setSelectedDate(parsed));
			}
		});
		effect(() => {
			const calDate = selectedDate;
			const formatted = format(calDate, 'yyyy-MM-dd');
			untracked(() => setDateModel((m) => ({ ...m, date: formatted })));
		});
	}, []);
	return (
		<div>
			<div className="relative flex flex-col items-center overflow-hidden rounded-2xl border">
				<Calendar className="border-none" date={selectedDate} onDateChange={setSelectedDate} />
				<div className="flex w-full items-center gap-2 border-t p-3">
					<Label className="shrink-0 text-xs" htmlFor="date-input-12">
						Enter date
					</Label>
					<InputGroup>
						<InputGroupInput
							className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
							id="date-input-12"
							type="date"
							onInput={(event) => onDateInput(event)}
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
