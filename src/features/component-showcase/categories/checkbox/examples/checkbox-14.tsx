import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RocketIcon } from 'lucide-react';
import { useId, useState } from 'react';

export function Checkbox14() {
	const id = useId();
	const [checked, setChecked] = useState<boolean>(false);
	function uniqueId(suffix: string): string {
		return `checkbox-14-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[400px]">
			<Label
				className="border-input has-data-[state=checked]:border-ring ease relative flex w-full rounded-md border p-4 shadow-xs transition-colors duration-200 motion-reduce:transition-none"
				htmlFor={uniqueId('checkbox14')}>
				<div className="flex flex-1 items-start gap-2">
					<div className="flex size-10 shrink-0 items-center justify-center rounded-md border">
						<RocketIcon className="text-primary size-4" />
					</div>
					<div className="grid grow gap-2 pt-0.5 select-none">
						<span>Basic plan</span>
						<span className="text-muted-foreground truncate text-xs">Includes up to 10 users and 5 projects</span>
					</div>
					<Checkbox id={uniqueId('checkbox14')} checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
				</div>
			</Label>
		</div>
	);
}
