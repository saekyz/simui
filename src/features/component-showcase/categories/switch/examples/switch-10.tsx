import { Switch } from '@/components/ui/switch';
import { MoonIcon, SunIcon, type LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Switch10() {
	const [value, setValue] = useState(true);
	const computedIcon: LucideIcon = value ? SunIcon : MoonIcon;
	return (
		<div>
			<div className="flex items-center gap-2">
				<Switch
					className="h-6! w-10! border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
					id="switch-10"
					checked={value}
					onCheckedChange={setValue}
				/>
				{createElement(computedIcon, { className: 'size-4' })}
			</div>
		</div>
	);
}
