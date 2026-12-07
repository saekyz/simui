import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDownIcon, ArrowLeftRightIcon } from 'lucide-react';
import { useState } from 'react';

interface CurrencyDef {
	code: string;
	flag: string | null;
	rateToVND: number;
	decimals: string;
}

const CURRENCIES: CurrencyDef[] = [
	{ code: 'VND', flag: '/assets/flags/VN.svg', rateToVND: 1, decimals: '1.0-0' },
	{ code: 'USD', flag: '/assets/flags/US.svg', rateToVND: 25000, decimals: '1.2-2' },
	{ code: 'EUR', flag: null, rateToVND: 27000, decimals: '1.2-2' },
	{ code: 'JPY', flag: '/assets/flags/JP.svg', rateToVND: 165, decimals: '1.0-0' },
	{ code: 'AUD', flag: '/assets/flags/AU.svg', rateToVND: 16000, decimals: '1.2-2' },
];
const currentDate = new Date();
const currencies = CURRENCIES;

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

export function Card12() {
	const [sendSlot, setSendSlot] = useState({ key: 0, currency: CURRENCIES[0] });
	const [getSlot, setGetSlot] = useState({ key: 0, currency: CURRENCIES[1] });
	const [sendAmount, setSendAmount] = useState(2000000);
	const [sendAmountSlot, setSendAmountSlot] = useState({
		key: 0,
		amount: 2000000,
		code: CURRENCIES[0].code,
		decimals: CURRENCIES[0].decimals,
	});
	const [amountSlot, setAmountSlot] = useState({ key: 0, amount: 80 });
	const [badgeSlot, setBadgeSlot] = useState({ key: 0, sendCode: 'VND', rate: '0.00004', getCode: 'USD' });
	const sendCurrency = sendSlot.currency;
	const getCurrency = getSlot.currency;
	const formattedRate = (() => {
		const rate = sendSlot.currency.rateToVND / getSlot.currency.rateToVND;
		return new Intl.NumberFormat('en', { maximumSignificantDigits: 4 }).format(rate);
	})();
	function cycleSendCurrency(): void {
		const curIdx = CURRENCIES.indexOf(sendSlot.currency);
		const getIdx = CURRENCIES.indexOf(getSlot.currency);
		let next = (curIdx + 1) % CURRENCIES.length;
		if (next === getIdx) next = (next + 1) % CURRENCIES.length;
		setSendSlot((s) => ({ key: s.key + 1, currency: CURRENCIES[next] }));
		setSendAmountSlot((s) => ({
			key: s.key + 1,
			amount: s.amount,
			code: CURRENCIES[next].code,
			decimals: CURRENCIES[next].decimals,
		}));
		triggerAnimation();
	}
	function cycleGetCurrency(): void {
		const curIdx = CURRENCIES.indexOf(getSlot.currency);
		const sendIdx = CURRENCIES.indexOf(sendSlot.currency);
		let next = (curIdx + 1) % CURRENCIES.length;
		if (next === sendIdx) next = (next + 1) % CURRENCIES.length;
		setGetSlot((s) => ({ key: s.key + 1, currency: CURRENCIES[next] }));
		triggerAnimation();
	}
	function swapCurrencies(): void {
		const sendCurrency = sendSlot.currency;
		const getCurrency = getSlot.currency;
		const prevGetAmount = amountSlot.amount;
		setSendSlot((s) => ({ key: s.key + 1, currency: getCurrency }));
		setGetSlot((s) => ({ key: s.key + 1, currency: sendCurrency }));
		setSendAmount(prevGetAmount);
		setSendAmountSlot((s) => ({
			key: s.key + 1,
			amount: prevGetAmount,
			code: getCurrency.code,
			decimals: getCurrency.decimals,
		}));
		triggerAnimation();
	}
	function calcGetAmount(): number {
		return (sendAmount * sendSlot.currency.rateToVND) / getSlot.currency.rateToVND;
	}
	function triggerAnimation(): void {
		const to = calcGetAmount();
		setAmountSlot((s) => ({ key: s.key + 1, amount: to }));
		const rate = sendSlot.currency.rateToVND / getSlot.currency.rateToVND;
		const formattedRate = new Intl.NumberFormat('en', { maximumSignificantDigits: 4 }).format(rate);
		setBadgeSlot((s) => ({
			key: s.key + 1,
			sendCode: sendSlot.currency.code,
			rate: formattedRate,
			getCode: getSlot.currency.code,
		}));
	}
	return (
		<div className="w-full">
			<section className="bg-muted mx-auto flex w-full max-w-120 flex-col gap-4 rounded-4xl px-1.5 shadow-none">
				<CardHeader className="flex flex-row items-center justify-between px-6 pt-4">
					<div className="flex items-center gap-2">
						<CardTitle>Convert</CardTitle>
						<Badge className="text-accent-foreground py-3" variant="outline">
							<span className="relative overflow-hidden">
								<span className="invisible whitespace-nowrap" aria-hidden="true">
									1 {badgeSlot.sendCode} = {badgeSlot.rate} {badgeSlot.getCode}
								</span>
								{[badgeSlot].map((slot, index) => (
									<span key={slot.key} className="absolute inset-0 flex items-center whitespace-nowrap">
										1 {slot.sendCode} = {slot.rate} {slot.getCode}
									</span>
								))}
							</span>
						</Badge>
					</div>
					<Badge className="text-muted-foreground gap-1.5" variant="secondary">
						<div className="size-1.5 rounded-full bg-emerald-500" />
						<span>Live</span>
						<span>·</span>
						<span>{format(currentDate, 'h:mm a')}</span>
					</Badge>
				</CardHeader>
				<Card className="ring-background! w-full rounded-3xl py-4">
					<CardContent className="flex flex-col items-center gap-1 px-4">
						<div className="border-input bg-muted flex w-full items-center justify-between rounded-3xl border p-4">
							<div className="bg-background flex items-center gap-1 rounded-full border px-3 py-2">
								<div className="relative overflow-hidden">
									<div className="invisible grid" aria-hidden="true">
										{currencies.map((c, index) => (
											<span key={c.code} className="col-start-1 row-start-1 flex items-center gap-1 whitespace-nowrap">
												<span className="size-5" />
												<span className="ml-2 text-lg font-semibold">{c.code}</span>
											</span>
										))}
									</div>
									{[sendSlot].map((slot, index) => (
										<div key={slot.key} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap">
											{slot.currency.flag ? (
												<img
													className="size-5 rounded-sm"
													src={slot.currency.flag}
													alt={slot.currency.code + ' flag'}
												/>
											) : (
												<span className="flex size-5 items-center justify-center rounded-full bg-blue-500/20 text-[9px] font-bold text-blue-600">
													EU
												</span>
											)}
											<span className="ml-2 text-lg font-semibold">{slot.currency.code}</span>
										</div>
									))}
								</div>
								<Button
									className="rounded-full"
									variant="ghost"
									size="icon-sm"
									aria-label="Change send currency"
									onClick={() => cycleSendCurrency()}>
									<ArrowDownIcon />
								</Button>
							</div>
							<div className="flex flex-col items-end gap-0.5">
								<span className="text-muted-foreground text-right text-xs">YOU SEND</span>
								<div className="relative overflow-hidden">
									<span className="invisible text-2xl whitespace-nowrap tabular-nums" aria-hidden="true">
										{formatCurrency(
												sendAmountSlot.amount,
												sendAmountSlot.code,
												'symbol-narrow',
												sendAmountSlot.decimals,
											)
										}
									</span>
									{[sendAmountSlot].map((slot, index) => (
										<span
											key={slot.key}
											className="absolute inset-0 flex items-center justify-end text-right text-2xl whitespace-nowrap tabular-nums">
											{formatCurrency(slot.amount, slot.code, 'symbol-narrow', slot.decimals)}
										</span>
									))}
								</div>
							</div>
						</div>
						<Button
							className="mx-auto rounded-full"
							variant="outline"
							size="icon-lg"
							aria-label="Swap currencies"
							onClick={() => swapCurrencies()}>
							<ArrowLeftRightIcon />
						</Button>
						<div className="border-input bg-muted flex w-full items-center justify-between rounded-3xl border p-4">
							<div className="bg-background flex items-center gap-1 rounded-full border px-3 py-2">
								<div className="relative overflow-hidden">
									<div className="invisible grid" aria-hidden="true">
										{currencies.map((c, index) => (
											<span key={c.code} className="col-start-1 row-start-1 flex items-center gap-1 whitespace-nowrap">
												<span className="size-5" />
												<span className="ml-2 text-lg font-semibold">{c.code}</span>
											</span>
										))}
									</div>
									{[getSlot].map((slot, index) => (
										<div key={slot.key} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap">
											{slot.currency.flag ? (
												<img
													className="size-5 rounded-sm"
													src={slot.currency.flag}
													alt={slot.currency.code + ' flag'}
												/>
											) : (
												<span className="flex size-5 items-center justify-center rounded-full bg-blue-500/20 text-[9px] font-bold text-blue-600">
													EU
												</span>
											)}
											<span className="ml-2 text-lg font-semibold">{slot.currency.code}</span>
										</div>
									))}
								</div>
								<Button
									className="rounded-full"
									variant="ghost"
									size="icon-sm"
									aria-label="Change receive currency"
									onClick={() => cycleGetCurrency()}>
									<ArrowDownIcon />
								</Button>
							</div>
							<div className="flex flex-col items-end gap-0.5">
								<span className="text-muted-foreground text-right text-xs">THEY GET</span>
								<div className="relative overflow-hidden">
									<span className="invisible text-2xl whitespace-nowrap tabular-nums" aria-hidden="true">
										{formatCurrency(
												amountSlot.amount,
												getCurrency.code,
												'symbol-narrow',
												getCurrency.decimals,
											)
										}
									</span>
									{[amountSlot].map((slot, index) => (
										<span
											key={slot.key}
											className="absolute inset-0 flex items-center justify-end text-right text-2xl whitespace-nowrap tabular-nums">
											{formatCurrency(
													slot.amount,
													getCurrency.code,
													'symbol-narrow',
													getCurrency.decimals,
												)
											}
										</span>
									))}
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
				<CardFooter className="bg-muted items-center= flex-col px-6 pb-4">
					<div className="text-muted-foreground flex items-center gap-1 text-xs">
						<p>Tap a currency to switch - use the arrow to swap</p>
					</div>
				</CardFooter>
			</section>
		</div>
	);
}
