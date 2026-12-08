import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox13() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-13-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox id={uniqueId('checkbox13')} />
				<Label className="flex items-center" htmlFor={uniqueId('checkbox13')}>
					<span>
						I agree to the{' '}
						<a className="underline" href="#">
							terms and conditions
						</a>
					</span>
				</Label>
			</div>
		</div>
	);
}
