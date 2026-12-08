import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId, useState } from 'react';

export function Checkbox10() {
	const id = useId();
	const [checked, setChecked] = useState<boolean>(false);
	function uniqueId(suffix: string): string {
		return `checkbox-10-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[400px]">
			<Label
				className="border-input has-data-[state=checked]:border-ring ease relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs transition-colors duration-200 motion-reduce:transition-none"
				htmlFor={uniqueId('checkbox10')}>
				<div className="flex items-start gap-2">
					<Checkbox id={uniqueId('checkbox10')} checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
					<div className="grid grow gap-2 pt-0.5 select-none">
						<span>
							Checkbox label <span className="text-muted-foreground text-xs">(Sublabel)</span>
						</span>
						<span className="text-muted-foreground text-xs">The description of the checkbox here.</span>
					</div>
				</div>
			</Label>
		</div>
	);
}
