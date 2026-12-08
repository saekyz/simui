import { Switch } from '@/components/ui/switch';

export function Switch01() {
	return (
		<div>
			<Switch
				className="h-6! w-10! border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
				id="switch-01"
			/>
		</div>
	);
}
