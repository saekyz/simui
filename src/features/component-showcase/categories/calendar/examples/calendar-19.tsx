import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { addMonths, format } from 'date-fns';
import { useMemo, useState } from 'react';

function formatPrice(amount: number): string {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(amount);
}

function generateMockPriceData(): Record<string, number> {
	const data: Record<string, number> = {};
	const todayDate = new Date();
	for (let i = 0; i < 180; i++) {
		const date = new Date(todayDate);
		date.setDate(todayDate.getDate() + i);
		data[format(date, 'yyyy-MM-dd')] = Math.floor(Math.random() * (200 - 80 + 1)) + 80;
	}
	return data;
}

export function Calendar19({ className }: { className?: string }) {
	const [date, setDate] = useState<Date | undefined>(() => addMonths(new Date(), 1));
	const prices = useMemo(generateMockPriceData, []);

	return (
		<div>
			<Calendar
				className={cn('rounded-2xl border p-3 [--cell-size:--spacing(12)]', className)}
				date={date}
				onDateChange={setDate}
				dayClassName="[&>span]:text-sm [&>span]:opacity-100"
				renderDay={(day) => {
					const price = prices[format(day, 'yyyy-MM-dd')];
					return (
						<span className="flex flex-col">
							{day.getDate()}
							{price !== undefined ? (
								<span
									className={cn(
										'text-muted-foreground group-data-[selected=true]/day:text-primary-foreground/70 text-[10px] font-medium',
										price < 120 && 'text-emerald-500!',
									)}>
									{formatPrice(price)}
								</span>
							) : null}
						</span>
					);
				}}
			/>
			<p className="text-muted-foreground mt-4 text-center text-xs">Pricing Calendar</p>
		</div>
	);
}
