import { labelClass } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Switch08() {
	const [value, setValue] = useState(true);
	return (
		<div>
			<div className="flex items-center gap-2">
				<Switch
					className="h-6! w-10! border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
					id="switch-08"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span className={cn(labelClass)}>{value ? <>On</> : <>Off</>}</span>
			</div>
		</div>
	);
}
