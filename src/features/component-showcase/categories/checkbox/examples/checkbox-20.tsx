import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ZapIcon } from 'lucide-react';
import { useId, useState } from 'react';

export function Checkbox20() {
	const id = useId();
	const [checked, setChecked] = useState<boolean>(false);
	function uniqueId(suffix: string): string {
		return `checkbox-20-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[400px]">
			<Label
				className="border-input has-data-[state=checked]:border-ring relative flex w-full flex-col gap-0 rounded-md border shadow-xs"
				htmlFor={uniqueId('checkbox20')}>
				<div className="peer flex w-full flex-1 items-start gap-2 p-3">
					<div className="flex size-8 shrink-0 items-center justify-center rounded-md border">
						<ZapIcon className="text-primary size-4" />
					</div>
					<span className="grid h-8 grow items-center gap-2 select-none">Enterprise plan</span>
					<Checkbox id={uniqueId('checkbox20')} checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
				</div>
				<div className="peer-has-data-[state=checked]:border-ring text-primary flex w-full flex-col gap-2 border-t p-3 text-sm">
					<Badge className="h-5.5 w-fit rounded-sm" variant="outline">
						<div className="flex items-center justify-center gap-1.5">
							<div className="size-3 rounded-full border-[3px] border-emerald-100 bg-emerald-500" />
							<span>Limited</span>
						</div>
					</Badge>
					<div className="space-x-1">
						<span className="text-lg">$40</span>
						<span>per month</span>
					</div>
					<span className="text-muted-foreground">
						Unlimited users, unlimited individual data and access to all features.
					</span>
				</div>
			</Label>
		</div>
	);
}
