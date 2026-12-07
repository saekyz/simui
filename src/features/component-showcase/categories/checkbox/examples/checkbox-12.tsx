import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox12() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-12-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-start gap-3">
				<Label className="flex items-start gap-2" htmlFor={uniqueId('checkbox12')}>
					<div className="grid grow gap-2 pt-0.5">
						<div>
							Checkbox label <span className="text-muted-foreground text-xs">(Sublabel)</span>
						</div>
						<span className="text-muted-foreground text-xs">Save my login details for next time.</span>
					</div>
				</Label>
				<Checkbox id={uniqueId('checkbox12')} />
			</div>
		</div>
	);
}
