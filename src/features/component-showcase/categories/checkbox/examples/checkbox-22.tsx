import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useId, useState } from 'react';

export function Checkbox22() {
	const id = useId();
	const [checked, setChecked] = useState<boolean>(false);
	function uniqueId(suffix: string): string {
		return `checkbox-22-${id}-${suffix}`;
	}
	return (
		<div className="w-fit">
			<fieldset className="space-y-4">
				<legend className="text-foreground text-sm leading-none font-medium">Appearance mode toggle checkbox</legend>
				<div className="flex flex-col justify-center">
					<Checkbox
						className="peer sr-only"
						id={uniqueId('theme-checkbox')}
						checked={checked}
						onCheckedChange={(v) => setChecked(v === true)}
					/>
					<Label
						className="group border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground peer-focus-visible:border-ring peer-focus-visible:ring-ring/50 ease relative inline-flex size-9 items-center justify-center rounded-md border shadow-xs transition-all duration-150 outline-none select-none peer-focus-visible:ring-[3px] motion-reduce:transition-none"
						htmlFor={uniqueId('theme-checkbox')}
						data-state={checked ? 'dark' : 'light'}>
						<SunIcon className="size-4 shrink-0 scale-95 opacity-0 transition-all group-data-[state=light]:scale-100 group-data-[state=light]:opacity-100 motion-reduce:transition-none" />
						<MoonIcon className="absolute size-4 shrink-0 scale-100 opacity-100 transition-all group-data-[state=light]:scale-95 group-data-[state=light]:opacity-0 motion-reduce:transition-none" />
					</Label>
				</div>
			</fieldset>
		</div>
	);
}
