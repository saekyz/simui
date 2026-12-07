import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox07() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-07-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-start gap-3">
				<Checkbox id={uniqueId('checkbox-remember-me')} checked={true} />
				<Label className="flex items-start gap-2" htmlFor={uniqueId('checkbox-remember-me')}>
					<div className="grid grow gap-2 pt-0.5">
						<span>Remember me</span>
						<span className="text-muted-foreground text-xs">Save my login details for next time.</span>
					</div>
				</Label>
			</div>
		</div>
	);
}
