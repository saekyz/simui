import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox01() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-01-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox id={uniqueId('checkbox01')} />
				<Label htmlFor={uniqueId('checkbox01')}>Basic checkbox</Label>
			</div>
		</div>
	);
}
