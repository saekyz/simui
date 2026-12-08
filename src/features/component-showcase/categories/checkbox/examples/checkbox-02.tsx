import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox02() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-02-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox
					className="data-[state=checked]:text-background data-[state=unchecked]:bg-background border-border focus-visible:ring-[#7F56D9] data-[state=checked]:border-[#7F56D9] data-[state=checked]:bg-[#7F56D9]"
					id={uniqueId('checkbox02')}
				/>
				<Label className="flex items-center" htmlFor={uniqueId('checkbox02')}>
					Custom color checkbox
				</Label>
			</div>
		</div>
	);
}
