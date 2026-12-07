import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useId, useState } from 'react';

export function Checkbox09() {
	const id = useId();
	const [checked, setChecked] = useState<boolean>(false);
	function uniqueId(suffix: string): string {
		return `checkbox-09-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[230px]">
			<div className="flex items-start gap-3">
				<Checkbox id={uniqueId('checkbox09')} checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
				<Label className="flex items-start gap-2" htmlFor={uniqueId('checkbox09')}>
					<div className="grid grow gap-2 pt-0.5">
						<span>Subscribe to newsletter</span>
						<span className="text-muted-foreground text-xs">Get the latest news and updates from us.</span>
					</div>
				</Label>
			</div>
			<div
				className="grid transition-all duration-200 ease-in-out data-[state=collapsed]:grid-rows-[0fr] data-[state=collapsed]:opacity-0 data-[state=expanded]:grid-rows-[1fr] data-[state=expanded]:opacity-100 motion-reduce:transition-none"
				data-state={checked ? 'expanded' : 'collapsed'}>
				<div className="pointer-events-none -m-2 overflow-hidden p-2">
					<div className="pointer-events-auto mt-3">
						<Input className="h-9 w-full" type="text" placeholder="Enter your email address" />
					</div>
				</div>
			</div>
		</div>
	);
}
