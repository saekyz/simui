import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId, useState } from 'react';

export function Checkbox04() {
	const id = useId();
	const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate');
	function uniqueId(suffix: string): string {
		return `checkbox-04-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox id={uniqueId('indeterminate-checkbox')} checked={checked} onCheckedChange={setChecked} />
				<Label className="flex items-center" htmlFor={uniqueId('indeterminate-checkbox')}>
					Indeterminate checkbox
				</Label>
			</div>
		</div>
	);
}
