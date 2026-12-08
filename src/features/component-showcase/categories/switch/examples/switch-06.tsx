import { Switch } from '@/components/ui/switch';

export function Switch06() {
	return (
		<div>
			<Switch
				className="[&>[data-slot=switch-thumb]]:border-input/80! h-3! w-10! border-0 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb]]:border [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%)]!"
				id="switch-06"
			/>
		</div>
	);
}
