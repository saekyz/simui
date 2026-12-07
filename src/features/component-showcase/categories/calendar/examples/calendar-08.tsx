import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { useState } from 'react';

const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);

export function Calendar08() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [_captionLayout, setCaptionLayout] = useState<'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years'>(
		'dropdown',
	);
	return (
		<div>
			<CardContent className="relative rounded-2xl border p-0">
				<Calendar
					className="[&_[data-calendar-nav=next]]:hidden! [&_[data-calendar-nav=previous]]:hidden! **:[[data-calendar-select=month]]:flex-1! **:[[data-slot=select-trigger]]:w-full!"
					date={selectedDate}
					onDateChange={setSelectedDate}
					captionLayout={_captionLayout}
					min={minDate}
					max={maxDate}
				/>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Monthly / yearly selects</p>
		</div>
	);
}
