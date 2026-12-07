import { Input } from '@/components/ui/input';
import { labelClass } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export function Input53() {
	return (
		<div className="w-full max-w-[350px]">
			<span className={cn(labelClass, 'mb-2 text-sm')} id="input-53-label">
				Simple input
			</span>
			<div className="flex -space-x-px" role="group" aria-labelledby="input-53-label">
				<Input className="rounded-r-none focus-visible:z-20" type="text" placeholder="From" aria-label="From" />
				<Input className="rounded-l-none focus-visible:z-20" type="text" placeholder="To" aria-label="To" />
			</div>
		</div>
	);
}
