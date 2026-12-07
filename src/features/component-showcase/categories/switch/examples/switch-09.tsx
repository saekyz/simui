import { labelClass } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Switch09() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div className="group flex items-center gap-2" data-state={value ? 'checked' : 'unchecked'}>
				<span
					className={cn(
						labelClass,
						'group-data-[state=checked]:text-muted-foreground/70 flex-1 cursor-pointer text-right text-sm font-medium',
					)}
					onClick={() => setValue(false)}>
					Off
				</span>
				<Switch
					className="h-6! w-10! border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
					id="switch-09"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span
					className={cn(
						labelClass,
						'group-data-[state=unchecked]:text-muted-foreground/70 flex-1 cursor-pointer text-right text-sm font-medium',
					)}
					onClick={() => setValue(true)}>
					On
				</span>
			</div>
		</div>
	);
}
