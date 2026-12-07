import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useId } from 'react';

export function Checkbox16() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-16-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[400px]">
			<Label
				className="border-input has-data-[state=checked]:border-ring ease relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs transition-colors duration-200 motion-reduce:transition-none"
				htmlFor={uniqueId('checkbox16')}>
				<div className="flex flex-1 items-start gap-2">
					<Avatar className="size-10">
						<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
						<AvatarFallback className="bg-primary text-primary-foreground">AC</AvatarFallback>
					</Avatar>
					<div className="grid grow gap-2 pt-0.5">
						<span>
							Alan Cooper <span>@alan</span>
						</span>
						<span className="text-muted-foreground truncate text-xs">Frontend Developer, Payment</span>
					</div>
					<Checkbox id={uniqueId('checkbox16')} />
				</div>
			</Label>
		</div>
	);
}
