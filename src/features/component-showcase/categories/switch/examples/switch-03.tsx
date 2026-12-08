import { Switch } from '@/components/ui/switch';

export function Switch03() {
	return (
		<div>
			<Switch
				className="h-6! w-10! border-2 [--primary:var(--color-indigo-500)] [--ring:var(--color-indigo-300)] in-[.dark]:[--primary:var(--color-indigo-500)] in-[.dark]:[--ring:var(--color-indigo-900)] [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
				id="switch-03"
			/>
		</div>
	);
}
