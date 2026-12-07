import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';

export function Switch15() {
	const [value, setValue] = useState(false);
	return (
		<div>
			<div
				className="border-input data-[checked=true]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border shadow-xs outline-none"
				data-checked={value ? 'true' : 'false'}>
				<Label
					className="flex items-start gap-2 p-4 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-70"
					htmlFor="switch-15">
					<div className="flex flex-col gap-2">
						<span className="flex items-center gap-1">
							<span className="text-sm leading-4">Small</span>
							<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
						</span>
						<p className="text-muted-foreground text-xs font-normal">A short description goes here.</p>
					</div>
					<Switch id="switch-15" checked={value} onCheckedChange={setValue} />
				</Label>
			</div>
		</div>
	);
}
