import { Calendar } from '@/components/ui/calendar';
import { CardContent } from '@/components/ui/card';
import { useState } from 'react';

const minDate = new Date(2023, 0, 1);
const maxDate = new Date(2030, 11, 31);

export function Calendar09() {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
	const [_captionLayout, setCaptionLayout] = useState<'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years'>(
		'dropdown-years',
	);
	return (
		<div>
			<CardContent className="relative rounded-2xl border p-0">
				<Calendar
					date={selectedDate}
					onDateChange={setSelectedDate}
					captionLayout={_captionLayout}
					min={minDate}
					max={maxDate}
				/>
			</CardContent>
			<p className="text-muted-foreground mt-4 text-center text-xs">Yearly select + nav</p>
		</div>
	);
}
