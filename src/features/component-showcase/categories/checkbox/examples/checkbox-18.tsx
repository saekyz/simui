import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox18() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-18-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox
					className="peer border-input rounded-full focus-visible:ring-sky-600 data-[state=checked]:border-sky-600 data-[state=checked]:bg-sky-600"
					id={uniqueId('checkbox18')}
					defaultChecked
				/>
				<Label className="flex items-center" htmlFor={uniqueId('checkbox18')}>
					<span className="after:bg-muted-foreground peer-has-checked:text-muted-foreground relative peer-has-checked:line-through after:absolute after:top-1/2 after:left-0 after:h-px after:w-full after:origin-left after:-translate-y-1/2 after:scale-x-0 after:transition-transform after:ease-in-out peer-has-checked:after:scale-x-100 after:motion-reduce:transition-none">
						Implement new landing page
					</span>
				</Label>
			</div>
		</div>
	);
}
