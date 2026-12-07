import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox08() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-08-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-start gap-3">
				<Checkbox id={uniqueId('checkbox08')} checked={true} />
				<Label className="flex items-start gap-2" htmlFor={uniqueId('checkbox08')}>
					<div className="grid grow gap-2 pt-0.5">
						<div>
							Checkbox label <span className="text-muted-foreground text-xs">(Sublabel)</span>
						</div>
						<span className="text-muted-foreground text-xs">Save my login details for next time.</span>
					</div>
				</Label>
			</div>
		</div>
	);
}
