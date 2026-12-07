import { buttonVariants } from '@/components/ui/button';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ClassValue } from 'clsx';
import { addMonths, format } from 'date-fns';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useRef, useState } from 'react';

const _i18n = injectBrnCalendarI18n();
const _dateAdapter = injectDateAdapter<Date>();
const _btnClass = cn(
	buttonVariants({ variant: 'ghost' }),
	'size-12 p-0 font-normal aria-selected:opacity-100',
	'data-[outside]:text-muted-foreground data-[outside]:aria-selected:bg-accent/50 data-[outside]:aria-selected:text-muted-foreground data-[outside]:opacity-50 data-[outside]:aria-selected:opacity-30',
	'data-[today]:bg-accent data-[today]:text-accent-foreground',
	'data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary dark:hover:text-accent-foreground data-[selected]:focus:bg-primary data-[selected]:focus:text-primary-foreground',
	'data-[disabled]:text-muted-foreground data-[disabled]:opacity-50',
	'dark:hover:text-accent-foreground',
);
const _selectClass = 'gap-0 px-1.5 py-2 [&>ng-icon]:ml-1';

/** Equivalent of Angular's CurrencyPipe (`digitsInfo` = "minInt.minFrac-maxFrac"). */
function formatCurrency(amount: number, code: string, display: 'symbol' | 'symbol-narrow' = 'symbol', digitsInfo?: string): string {
	const [, minFrac, maxFrac] = digitsInfo?.match(/^\d+\.(\d+)-(\d+)$/) ?? [];
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: code,
		currencyDisplay: display === 'symbol-narrow' ? 'narrowSymbol' : 'symbol',
		...(minFrac !== undefined ? { minimumFractionDigits: Number(minFrac), maximumFractionDigits: Number(maxFrac) } : {}),
	}).format(amount);
}

export function Calendar19({
	calendarClass = '',
	min,
	max,
	captionLayout = 'label',
	disabled = false,
	dateDisabled = () => false,
	weekStartsOn = undefined,
	defaultFocusedDate,
}: {
	calendarClass?: ClassValue;
	min?: Date;
	max?: Date;
	captionLayout?: 'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years';
	disabled?: boolean;
	dateDisabled?: (date: Date) => boolean;
	weekStartsOn?: Weekday;
	defaultFocusedDate?: Date;
}) {
	const [date, setDate] = useState<Date>(addMonths(new Date(), 1));
	const _calendarRef = useRef<HTMLElement>(null);
	const generatedMockPrice = generateMockPriceData();
	// TODO @let
	const heading = _heading;
	const _computedCalenderClass = cn('rounded-2xl border p-3', calendarClass);
	const _heading = (() => {
		const config = _i18n.config();
		const date = _calendarRef.current?.focusedDate();
		return {
			header: config.formatHeader(_dateAdapter.getMonth(date), _dateAdapter.getYear(date)),
			month: config.formatMonth(_dateAdapter.getMonth(date)),
			year: config.formatYear(_dateAdapter.getYear(date)),
		};
	})();
	function generateMockPriceData(): Record<string, number> {
		const data: Record<string, number> = {};
		const todayDate = new Date();
		for (let i = 0; i < 180; i++) {
			const date = new Date(todayDate);
			date.setDate(todayDate.getDate() + i);
			const dateKey = format(date, 'yyyy-MM-dd');
			const randomPrice = Math.floor(Math.random() * (200 - 80 + 1)) + 80;
			data[dateKey] = randomPrice;
		}
		return data;
	}
	function getPriceForDate(date: Date): number {
		const dateKey = format(date, 'yyyy-MM-dd');
		return generatedMockPrice[dateKey];
	}
	function isGoodPrice(price: number): boolean {
		return price < 120;
	}
	return (
		<div>
			<div
				className={cn(_computedCalenderClass)}
				min={min}
				max={max}
				disabled={disabled}
				date={date}
				onDateChange={setDate}
				dateDisabled={dateDisabled}
				weekStartsOn={weekStartsOn}
				defaultFocusedDate={defaultFocusedDate}>
				<div className="inline-flex flex-col space-y-4">
					<div className="space-y-4">
						<div className="relative flex items-center justify-center pt-1">
							<div className="flex w-full items-center justify-center gap-1.5">
								{captionLayout === 'dropdown' ? (
									<>
										<Select>
											<SelectTrigger className={cn(_selectClass)} size="sm">
												<SelectValue />
											</SelectTrigger>
											<SelectContent className="max-h-80">
												<SelectGroup>
													{_i18n
														.config()
														.months()
														.map((month, index) => (
															<SelectItem key={month} value={month}>
																{month}
															</SelectItem>
														))}
												</SelectGroup>
											</SelectContent>
										</Select>
										<Select>
											<SelectTrigger className={cn(_selectClass)} size="sm">
												<SelectValue />
											</SelectTrigger>
											<SelectContent className="max-h-80">
												<SelectGroup>
													{_i18n
														.config()
														.years()
														.map((year, index) => (
															<SelectItem key={year} value={year}>
																{year}
															</SelectItem>
														))}
												</SelectGroup>
											</SelectContent>
										</Select>
									</>
								) : captionLayout === 'dropdown-months' ? (
									<>
										<Select>
											<SelectTrigger className={cn(_selectClass)} size="sm">
												<SelectValue />
											</SelectTrigger>
											<SelectContent className="max-h-80">
												<SelectGroup>
													{_i18n
														.config()
														.months()
														.map((month, index) => (
															<SelectItem key={month} value={month}>
																{month}
															</SelectItem>
														))}
												</SelectGroup>
											</SelectContent>
										</Select>
										<div className="text-sm font-medium">{heading.year}</div>
									</>
								) : captionLayout === 'dropdown-years' ? (
									<>
										<div className="text-sm font-medium">{heading.month}</div>
										<Select>
											<SelectTrigger className={cn(_selectClass)} size="sm">
												<SelectValue />
											</SelectTrigger>
											<SelectContent className="max-h-80">
												<SelectGroup>
													{_i18n
														.config()
														.years()
														.map((year, index) => (
															<SelectItem key={year} value={year}>
																{year}
															</SelectItem>
														))}
												</SelectGroup>
											</SelectContent>
										</Select>
									</>
								) : captionLayout === 'label' ? (
									<div className="text-sm font-medium">{heading.header}</div>
								) : null}
							</div>
							<div className="flex items-center space-x-1">
								<button className="focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground text-popover-foreground absolute left-1 inline-flex size-8 items-center justify-center rounded-md bg-transparent p-0 text-sm font-medium whitespace-nowrap transition-colors hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
									<ChevronLeftIcon className="size-4" />
								</button>
								<button className="focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground text-popover-foreground absolute right-1 inline-flex size-8 items-center justify-center rounded-md bg-transparent p-0 text-sm font-medium whitespace-nowrap transition-colors hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
									<ChevronRightIcon className="size-4" />
								</button>
							</div>
						</div>
					</div>
					<table className="w-full border-collapse space-y-1">
						<thead>
							<tr className="flex">
								<th
									className="text-muted-foreground w-12 rounded-md text-[0.8rem] font-normal"
									scope="col"
									aria-label={_i18n.config().labelWeekday(weekday)}>
									{_i18n.config().formatWeekdayName(weekday)}
								</th>
							</tr>
						</thead>
						<tbody role="rowgroup">
							<tr className="mt-2 flex w-full">
								{week.map((date, index) => (
									<td
										key={_dateAdapter.getTime(date)}
										className="data-[selected]:data-[outside]:bg-accent/50 data-[selected]:bg-accent relative size-12 p-0 text-center text-sm focus-within:relative focus-within:z-20 first:data-[selected]:rounded-l-md last:data-[selected]:rounded-r-md [&:has([aria-selected].day-range-end)]:rounded-r-md">
										<button className={cn(_btnClass)} date={date}>
											<span className="flex flex-col">
												{_dateAdapter.getDate(date)}{' '}
												{getPriceForDate(date) !== undefined ? (
													<span
														className={cn(
															'text-muted-foreground group-data-selected:text-primary-foreground/70 text-[10px] font-medium',
															{ 'text-emerald-500!': isGoodPrice(getPriceForDate(date)) },
														)}>
														{formatCurrency(getPriceForDate(date), 'USD', 'symbol', '1.0-0')}
													</span>
												) : null}
											</span>
										</button>
									</td>
								))}
							</tr>
						</tbody>
					</table>
				</div>
			</div>
			<p className="text-muted-foreground mt-4 text-center text-xs">Pricing Calendar</p>
		</div>
	);
}
