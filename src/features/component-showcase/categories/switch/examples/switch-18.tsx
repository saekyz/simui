import { Switch } from '@/components/ui/switch';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export function Switch18() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div
				className="group relative inline-grid h-9 grid-cols-[1fr_1fr] items-center text-sm font-medium"
				data-state={value ? 'checked' : 'unchecked'}>
				<Switch
					className="absolute inset-0 h-[inherit]! w-auto! rounded-xl border-2 data-[state=checked]:bg-blue-950 data-[state=unchecked]:bg-amber-300 dark:data-[state=unchecked]:bg-amber-500 [&_span]:h-full [&_span]:w-1/2 [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:data-[state=checked]:translate-x-full [&_span]:motion-reduce:transition-none [&_span]:data-[state=checked]:rtl:-translate-x-full [&>[data-slot=switch-thumb]]:size-8! [&>[data-slot=switch-thumb]]:rounded-[12px]! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%)]!"
					id="switch-12"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span
					className="pointer-events-none relative ms-0.5 flex min-w-8 rotate-45 items-center justify-center text-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[state=checked]:rotate-0 group-data-[state=checked]:text-white group-data-[state=unchecked]:invisible group-data-[state=unchecked]:translate-y-full motion-reduce:transition-none"
					onClick={() => setValue(false)}>
					<MoonIcon className="size-4" />
				</span>
				<span
					className="pointer-events-none relative me-0.5 flex min-w-8 rotate-45 items-center justify-center text-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[state=checked]:invisible group-data-[state=checked]:translate-y-full group-data-[state=unchecked]:rotate-0 group-data-[state=unchecked]:text-white motion-reduce:transition-none"
					onClick={() => setValue(true)}>
					<SunIcon className="size-4" />
				</span>
			</div>
		</div>
	);
}
