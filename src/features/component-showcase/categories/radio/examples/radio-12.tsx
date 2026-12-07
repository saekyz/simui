import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { RiAppleFill, RiPaypalFill } from '@remixicon/react';
import { WalletCardsIcon } from 'lucide-react';
import { useId, type ElementType } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
	icon: ElementType;
}
const items: RadioItem[] = [
	{ id: 1, value: 'card', label: 'Card', icon: WalletCardsIcon },
	{ id: 2, value: 'paypal', label: 'PayPal', icon: RiPaypalFill },
	{ id: 3, value: 'applePay', label: 'Apple Pay', icon: RiAppleFill },
];

export function Radio12() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-12-${id}-${suffix}`;
	}
	return (
		<div className="w-full">
			<RadioGroup className="grid grid-cols-3 justify-between gap-3 text-sm font-medium" defaultValue="card">
				{items.map((item, index) => (
					<div
						key={item.id}
						className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full rounded-md border shadow-xs outline-none">
						<Label
							className="flex w-full cursor-pointer flex-col items-start justify-between px-2 py-3 has-data-[disabled=true]:cursor-not-allowed! has-data-[disabled=true]:opacity-70"
							htmlFor={uniqueId('radio-12-' + item.value)}>
							<div className="flex w-full flex-1 flex-col items-center justify-center gap-2">
								<item.icon className="size-4 opacity-60" />
								<div className="text-foreground text-xs leading-none font-medium after:absolute after:inset-0">
									{item.label}
								</div>
							</div>
							<RadioGroupItem value={item.value} id={uniqueId('radio-12-' + item.value)} />
						</Label>
					</div>
				))}
			</RadioGroup>
		</div>
	);
}
