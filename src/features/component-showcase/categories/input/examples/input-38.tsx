import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger } from '@/components/ui/popover';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoDate } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { format, isValid, parse } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';

const mask: MaskitoOptions = maskitoDate({ mode: 'mm/dd/yyyy', separator: '/' });

export function Input38() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [inputValue, setInputValue] = useState(formatDate(selectedDate));
	const maskitoRef = useMaskito({ options: mask });
	const [open, setOpen] = useState(false);
	function onInputChange(value: string): void {
		const date = parseDate(value);
		if (date && isValid(date)) {
			setSelectedDate(date);
		}
	}
	function onDateChange(date: Date | null, ctx: any): void {
		setSelectedDate(date);
		setInputValue(formatDate(date));
		ctx.close();
	}
	function formatDate(date: Date | null): string {
		if (!date || !isValid(date)) {
			return '';
		}
		return format(date, 'MM/dd/yyyy');
	}
	function parseDate(value: string): Date | null {
		if (!value || value.length < 10) {
			return null;
		}
		try {
			return parse(value, 'MM/dd/yyyy', new Date());
		} catch {
			return null;
		}
	}
	return (
		<div className="w-full max-w-[350px]">
			<Popover open={open} onOpenChange={setOpen}>
				<Label className="mb-2 text-sm" htmlFor="input-38">
					Date picker
				</Label>
				<InputGroup>
					<InputGroupInput
						id="input-38"
						type="text"
						placeholder="mm / dd / yyyy"
						ref={maskitoRef}
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onChange={(e) => {
							const event = e.target.value;
							onInputChange(event);
						}}
					/>
					<InputGroupAddon align="inline-end">
						<PopoverTrigger asChild>
							<InputGroupButton variant="ghost" size="icon-xs">
								<CalendarIcon />
							</InputGroupButton>
						</PopoverTrigger>
					</InputGroupAddon>
				</InputGroup>
				<CardContent className="bg-background rounded-2xl border p-0">
					<Calendar
						date={selectedDate}
						onDateChange={setSelectedDate}
						onDateChange={(event) => onDateChange(event, { close: () => setOpen(false) })}
					/>
				</CardContent>
			</Popover>
		</div>
	);
}
