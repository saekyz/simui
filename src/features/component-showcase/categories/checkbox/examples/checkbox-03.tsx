import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MoonIcon } from 'lucide-react';
import { useId } from 'react';

export function Checkbox03() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-03-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox checkIcon={<MoonIcon />} id={uniqueId('checkbox03')} />
				<Label className="flex items-center" htmlFor={uniqueId('checkbox03')}>
					Custom icon
				</Label>
			</div>
		</div>
	);
}
