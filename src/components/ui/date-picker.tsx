import { Button } from '@/components/ui/button';
import { Calendar, type CalendarProps } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { ChevronDownIcon } from 'lucide-react';
import * as React from 'react';

export type DatePickerProps = Omit<CalendarProps, 'date' | 'onDateChange' | 'className'> & {
	date?: Date;
	onDateChange?: (date: Date | undefined) => void;
	/** Text shown when no date is selected. */
	placeholder?: React.ReactNode;
	formatDate?: (date: Date) => string;
	/** Close the popover after a date is picked. */
	autoCloseOnSelect?: boolean;
	buttonId?: string;
	className?: string;
	variant?: React.ComponentProps<typeof Button>['variant'];
	align?: 'start' | 'center' | 'end';
	showTrigger?: boolean;
};

/** Button that opens a single-date calendar in a popover. */
export function DatePicker({
	date,
	onDateChange,
	placeholder = 'Pick a date',
	formatDate = (d) => d.toDateString(),
	autoCloseOnSelect = false,
	buttonId,
	className,
	variant = 'outline',
	align = 'start',
	showTrigger = true,
	disabled,
	...calendarProps
}: DatePickerProps) {
	const [open, setOpen] = React.useState(false);
	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					id={buttonId}
					type="button"
					variant={variant}
					disabled={disabled}
					data-placeholder={date ? undefined : ''}
					className={cn('data-placeholder:text-muted-foreground justify-between', className)}>
					<span className="truncate">{date ? formatDate(date) : placeholder}</span>
					{showTrigger && <ChevronDownIcon />}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-fit p-0" align={align} sideOffset={5}>
				<Calendar
					className="rounded-none border-0"
					{...calendarProps}
					date={date}
					defaultFocusedDate={date ?? calendarProps.defaultFocusedDate}
					onDateChange={(next) => {
						onDateChange?.(next);
						if (autoCloseOnSelect) setOpen(false);
					}}
				/>
			</PopoverContent>
		</Popover>
	);
}
