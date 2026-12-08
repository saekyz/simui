import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox05() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-05-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox disabled id={uniqueId('checkbox05')} />
				<Label className="flex items-center" htmlFor={uniqueId('checkbox05')}>
					Disabled checkbox
				</Label>
			</div>
		</div>
	);
}
