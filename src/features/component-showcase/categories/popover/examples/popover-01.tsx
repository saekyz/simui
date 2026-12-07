import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ListFilterIcon } from 'lucide-react';
import { useState } from 'react';

interface FilterState {
	realTime: boolean;
	topChannels: boolean;
	lastOrders: boolean;
	totalSpent: boolean;
}

type FilterKey = keyof FilterState;

export function Popover01() {
	const [filters, setFilters] = useState<FilterState>({
		realTime: false,
		topChannels: false,
		lastOrders: false,
		totalSpent: false,
	});
	const [open, setOpen] = useState(false);
	function updateFilter(key: FilterKey, checked: boolean): void {
		setFilters((filters) => ({ ...filters, [key]: checked }));
	}
	function clearFilters(ctx: { close: () => void }): void {
		setFilters({
			realTime: false,
			topChannels: false,
			lastOrders: false,
			totalSpent: false,
		});
		ctx.close();
	}
	function applyFilters(ctx: { close: () => void }): void {
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button className="relative size-9" variant="outline" size="icon">
						<ListFilterIcon className="size-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-36 gap-3 p-3" sideOffset={5}>
					<div className="text-muted-foreground text-xs font-semibold">Filters</div>
					<div className="space-y-2">
						<Label className="text-foreground flex items-center font-normal" htmlFor="real-time">
							<Checkbox
								id="real-time"
								checked={filters.realTime}
								onCheckedChange={(event) => {
									updateFilter('realTime', event === true);
								}}
							/>{' '}
							Real Time
						</Label>
						<Label className="text-foreground flex items-center font-normal" htmlFor="top-channels">
							<Checkbox
								id="top-channels"
								checked={filters.topChannels}
								onCheckedChange={(event) => {
									updateFilter('topChannels', event === true);
								}}
							/>{' '}
							Top Channels
						</Label>
						<Label className="text-foreground flex items-center font-normal" htmlFor="last-orders">
							<Checkbox
								id="last-orders"
								checked={filters.lastOrders}
								onCheckedChange={(event) => {
									updateFilter('lastOrders', event === true);
								}}
							/>{' '}
							Last Orders
						</Label>
						<Label className="text-foreground flex items-center font-normal" htmlFor="total-spent">
							<Checkbox
								id="total-spent"
								checked={filters.totalSpent}
								onCheckedChange={(event) => {
									updateFilter('totalSpent', event === true);
								}}
							/>{' '}
							Total Spent
						</Label>
					</div>
					<hr className="border-muted -mx-4" />
					<div className="flex justify-between gap-3">
						<Button
							className="h-7 w-fit px-2 text-xs"
							variant="outline"
							size="sm"
							onClick={() => clearFilters({ close: () => setOpen(false) })}>
							Clear
						</Button>
						<Button
							className="h-7 w-fit px-2 text-xs"
							variant="default"
							size="sm"
							onClick={() => applyFilters({ close: () => setOpen(false) })}>
							Apply
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
