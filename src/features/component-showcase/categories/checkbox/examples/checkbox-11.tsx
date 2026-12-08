import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox11() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-11-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[300px]">
			<div className="flex flex-row items-center justify-between gap-2">
				<Label className="flex-1" htmlFor={uniqueId('checkbox11')}>
					Right checkbox
				</Label>
				<Checkbox id={uniqueId('checkbox11')} />
			</div>
		</div>
	);
}
