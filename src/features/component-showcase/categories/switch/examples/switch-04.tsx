import { Switch } from '@/components/ui/switch';

export function Switch04() {
	return (
		<div>
			<Switch
				className="h-6! w-10! border-2 [&>hlm-switch-thumb]:size-5! [&>hlm-switch-thumb[data-state=checked]]:translate-x-[calc(100%-4px)]!"
				disabled
				id="switch-04"
			/>
		</div>
	);
}
