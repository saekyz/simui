import { CalendarRange } from '@/components/ui/calendar';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger } from '@/components/ui/popover';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoDateRange } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { addDays, format, isValid, parse } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';

interface ParsedDate {
	startDate: Date | null;
	endDate: Date | null;
}
const mask: MaskitoOptions = maskitoDateRange({
	mode: 'mm/dd/yyyy',
	dateSeparator: '/',
	rangeSeparator: ' - ',
});
const minDate: Date = new Date();
const maxDate: Date = addDays(new Date(), 5);

export function Input40() {
	const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(null);
	const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>(null);
	const [inputValue, setInputValue] = useState<string>(formatDateRange(selectedStartDate, selectedEndDate));
	const maskitoRef = useMaskito({ options: mask });
	const [open, setOpen] = useState(false);
	function onInputChange(value: string): void {
		const { startDate, endDate } = parseDateRange(value);
		if (startDate && isValid(startDate)) {
			setSelectedStartDate(startDate);
		}
		if (endDate && isValid(endDate)) {
			setSelectedEndDate(endDate);
		}
	}
	function onDateRangeChange(ctx: any): void {
		setInputValue(formatDateRange(selectedStartDate, selectedEndDate));
		// Close popover when both dates are selected
		if (selectedStartDate && selectedEndDate) {
			ctx.close();
		}
	}
	function formatDateRange(startDate: Date | null, endDate: Date | null): string {
		const start = startDate && isValid(startDate) ? format(startDate, 'MM/dd/yyyy') : '';
		const end = endDate && isValid(endDate) ? format(endDate, 'MM/dd/yyyy') : '';
		if (start && end) {
			return `${start} - ${end}`;
		} else if (start) {
			return `${start} - `;
		}
		return '';
	}
	function parseDateRange(value: string): ParsedDate {
		if (!value) {
			return { startDate: null, endDate: null };
		}
		const parts = value.split(' - ');
		const startDateStr = parts[0]?.trim();
		const endDateStr = parts[1]?.trim();
		let startDate: Date | null = null;
		let endDate: Date | null = null;
		if (startDateStr && startDateStr.length >= 10) {
			try {
				startDate = parse(startDateStr, 'MM/dd/yyyy', new Date());
				if (!isValid(startDate)) {
					startDate = null;
				}
			} catch {
				startDate = null;
			}
		}
		if (endDateStr && endDateStr.length >= 10) {
			try {
				endDate = parse(endDateStr, 'MM/dd/yyyy', new Date());
				if (!isValid(endDate)) {
					endDate = null;
				}
			} catch {
				endDate = null;
			}
		}
		return { startDate, endDate };
	}
	return (
		<div className="w-full max-w-[350px]">
			<Popover open={open} onOpenChange={setOpen}>
				<Label className="mb-2 text-sm" htmlFor="input-40">
					Date range picker (unavailable dates)
				</Label>
				<InputGroup>
					<InputGroupInput
						id="input-40"
						type="text"
						placeholder="mm/dd/yyyy - mm/dd/yyyy"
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
				<div className="bg-background flex size-fit">
					<CalendarRange
						min={minDate}
						max={maxDate}
						startDate={selectedStartDate}
						onStartDateChange={setSelectedStartDate}
						endDate={selectedEndDate}
						onEndDateChange={setSelectedEndDate}
						onEndDateChange={() => onDateRangeChange({ close: () => setOpen(false) })}
					/>
				</div>
			</Popover>
		</div>
	);
}
