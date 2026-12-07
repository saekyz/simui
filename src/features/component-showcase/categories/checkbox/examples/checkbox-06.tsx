import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox06() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-06-${id}-${suffix}`;
	}
	return (
		<div>
			<div className="flex items-center gap-3">
				<Checkbox id={uniqueId('checkbox06')} checked={true} />
				<Label className="group flex items-center" htmlFor={uniqueId('checkbox06')}>
					<span className="group-has-data-[state=checked]:text-muted-foreground relative transition-all duration-100 before:absolute before:top-1/2 before:left-0 before:h-[1px] before:w-full before:origin-left before:scale-x-0 before:bg-current before:transition-transform before:duration-300 before:ease-out group-has-data-[state=checked]:before:scale-x-100 motion-reduce:transition-none before:motion-reduce:transition-none">
						Clean your bedroom?
					</span>
				</Label>
			</div>
		</div>
	);
}
