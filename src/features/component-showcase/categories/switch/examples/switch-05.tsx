import { Switch } from '@/components/ui/switch';

export function Switch05() {
	return (
		<div>
			<Switch
				className="h-6! w-10! rounded-md border-2 [&>hlm-switch-thumb]:size-5! [&>hlm-switch-thumb]:rounded-[6px] [&>hlm-switch-thumb[data-state=checked]]:translate-x-[calc(100%-4px)]!"
				id="switch-05"
			/>
		</div>
	);
}
