import { Switch } from '@/components/ui/switch';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export function Switch12() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div
				className="group relative inline-grid h-9 grid-cols-[1fr_1fr] items-center text-sm font-medium"
				data-state={value ? 'checked' : 'unchecked'}>
				<Switch
					className="data-[state=checked]:bg-input/50 data-[state=unchecked]:bg-input/50 absolute inset-0 h-[inherit]! w-auto! border-2 [&_span]:h-full [&_span]:w-1/2 [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:data-[state=checked]:translate-x-full [&_span]:motion-reduce:transition-none [&_span]:data-[state=checked]:rtl:-translate-x-full [&>[data-slot=switch-thumb]]:size-8! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%)]!"
					id="switch-12"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span
					className="group-data-[state=checked]:text-muted-foreground/70 pointer-events-none relative ms-0.5 flex min-w-8 items-center justify-center text-center"
					onClick={() => setValue(false)}>
					<MoonIcon className="size-4" />
				</span>
				<span
					className="group-data-[state=unchecked]:text-muted-foreground/70 pointer-events-none relative me-0.5 flex min-w-8 items-center justify-center text-center"
					onClick={() => setValue(true)}>
					<SunIcon className="size-4" />
				</span>
			</div>
		</div>
	);
}
