import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoDateTime } from '@maskito/kit';
import { ClockIcon } from 'lucide-react';

const mask: MaskitoOptions = maskitoDateTime({
	dateMode: 'mm/dd/yyyy',
	timeMode: 'HH:MM',
	dateTimeSeparator: ' , ',
});

export function Input37() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-37">
				Date and time input
			</Label>
			<InputGroup>
				<InputGroupInput id="input-37" type="text" placeholder="mm / dd / yyyy , --:--" maskito={mask} />
				<InputGroupAddon align="inline-end">
					<ClockIcon />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
