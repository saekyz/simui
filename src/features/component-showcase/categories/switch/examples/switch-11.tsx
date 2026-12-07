import { Switch } from '@/components/ui/switch';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export function Switch11() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div className="group flex items-center gap-2" data-state={value ? 'checked' : 'unchecked'}>
				<span
					className="group-data-[state=checked]:text-muted-foreground/70 flex flex-1 cursor-pointer items-center text-right text-sm font-medium"
					onClick={() => setValue(false)}>
					<MoonIcon className="size-4" />
				</span>
				<Switch
					className="h-6! w-10! border-2 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb][data-state=checked]]:translate-x-[calc(100%-4px)]!"
					id="switch-11"
					checked={value}
					onCheckedChange={setValue}
				/>
				<span
					className="group-data-[state=unchecked]:text-muted-foreground/70 flex flex-1 cursor-pointer items-center text-right text-sm font-medium"
					onClick={() => setValue(true)}>
					<SunIcon className="size-4" />
				</span>
			</div>
		</div>
	);
}
