import { CalendarRange } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { addDays, isSameDay, isWeekend } from 'date-fns';

const minDate = new Date();

export function Calendar03() {
	const isDateUnavailable = (date: Date): boolean => {
		if (isWeekend(date)) {
			return true;
		}
		return disabledRanges.some((disabledDate) => isSameDay(date, disabledDate));
	};
	const disabledRanges: Date[] = [minDate, addDays(minDate, 14), addDays(minDate, 23)];
	return (
		<div>
			<CardContent className="rounded-2xl border p-0">
				<CalendarRange dateDisabled={isDateUnavailable} min={minDate} />
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Disabled dates</p>
		</div>
	);
}
