import { Switch } from '@/components/ui/switch';

export function Switch05() {
	return (
		<div>
			<Switch
				className="h-6! w-10! rounded-md border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb]]:rounded-[6px] [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
				id="switch-05"
			/>
		</div>
	);
}
