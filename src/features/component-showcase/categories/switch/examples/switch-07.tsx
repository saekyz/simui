import { Switch } from '@/components/ui/switch';

export function Switch07() {
	return (
		<div>
			<div className="flex items-center">
				<Switch
					className="data-[state=unchecked]:bg-background data-[state=unchecked]:border-input [&>hlm-switch-thumb]:data-unchecked:bg-input mr-2 h-6! w-10! border-2 pl-0.5 [&>hlm-switch-thumb]:size-5! [&>hlm-switch-thumb[data-state=checked]]:translate-x-[calc(100%-6px)]! [&>hlm-switch-thumb[data-state=unchecked]]:size-4!"
					id="switch-07"
				/>
			</div>
		</div>
	);
}
