import { Switch } from '@/components/ui/switch';
import { useState } from 'react';

export function Switch14() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div
				className="group relative inline-grid h-9 grid-cols-[1fr_1fr] items-center text-sm font-medium"
				data-state={value ? 'checked' : 'unchecked'}>
				<Switch
					className="data-[state=unchecked]:bg-input/50 absolute inset-0 h-[inherit]! w-auto! rounded-md border-2 [&_span]:h-full [&_span]:w-1/2 [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:data-[state=checked]:translate-x-full [&_span]:motion-reduce:transition-none [&_span]:data-[state=checked]:rtl:-translate-x-full [&>[data-slot=switch-thumb]]:size-8! [&>[data-slot=switch-thumb]]:rounded-[6px]! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%)]!"
					id="switch-13"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span
					className="pointer-events-none relative ms-0.5 flex min-w-8 items-center justify-center text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=checked]:invisible group-data-[state=unchecked]:translate-x-full motion-reduce:transition-none group-data-[state=unchecked]:rtl:-translate-x-full"
					onClick={() => setValue(false)}>
					<span className="text-[10px] font-medium uppercase">Off</span>
				</span>
				<span
					className="group-data-[state=checked]:text-background pointer-events-none relative me-0.5 flex min-w-8 items-center justify-center text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=checked]:-translate-x-full group-data-[state=unchecked]:invisible motion-reduce:transition-none group-data-[state=checked]:rtl:translate-x-full"
					onClick={() => setValue(true)}>
					<span className="text-[10px] font-medium uppercase">On</span>
				</span>
			</div>
		</div>
	);
}
