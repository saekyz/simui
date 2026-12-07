import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { MinusIcon, PlusIcon, UserRoundCheckIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog35() {
	const [purchaseSeats, setPurchaseSeats] = useState(28);
	const [pricePerSeat, setPricePerSeat] = useState(10);
	const [open, setOpen] = useState(false);
	const totalPrice = purchaseSeats * pricePerSeat;
	function increaseSeats(): void {
		setPurchaseSeats(purchaseSeats + 1);
	}
	function decreaseSeats(): void {
		if (purchaseSeats > 1) {
			setPurchaseSeats(purchaseSeats - 1);
		}
	}
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Purchase seats</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[400px]">
					<div className="border-input flex gap-4 border-b p-6">
						<div className="flex size-11 items-center justify-center rounded-lg border shadow-xs">
							<UserRoundCheckIcon className="text-muted-foreground size-6" />
						</div>
						<div className="flex flex-col gap-0.5">
							<p className="text-md font-semibold">Purchase seats</p>
							<p className="text-muted-foreground text-sm">Select how many seats you need.</p>
						</div>
					</div>
					<div className="flex flex-col gap-3 px-6 pt-4 pb-8">
						<div className="flex h-22.5 items-center justify-center">
							<div className="flex items-center gap-6">
								<Button size="icon" variant="outline" disabled={purchaseSeats === 1} onClick={() => decreaseSeats()}>
									<MinusIcon className="text-muted-foreground text-xl" />
								</Button>
								<span className="flex size-22.5 items-center justify-center text-center text-7xl font-semibold select-none">
									{purchaseSeats}
								</span>
								<Button size="icon" variant="outline" onClick={() => increaseSeats()}>
									<PlusIcon className="text-muted-foreground text-xl" />
								</Button>
							</div>
						</div>
						<div className="border-input border-t" />
						<div className="flex flex-col gap-3">
							<div className="flex">
								<span className="flex-1 text-base font-semibold">Price per seat</span>
								<span className="text-muted-foreground text-base">$ {pricePerSeat}</span>
							</div>
							<div className="flex">
								<span className="flex-1 text-base font-semibold">Total</span>
								<span className="text-muted-foreground text-base">$ {totalPrice}</span>
							</div>
						</div>
					</div>
					<div className="border-input flex gap-2 border-t p-6">
						<Button className="flex-1" variant="outline" size="sm" onClick={() => setOpen(false)}>
							Cancel
						</Button>
						<Button className="flex-1" size="sm" onClick={() => setOpen(false)}>
							Purchase seats
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
