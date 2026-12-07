import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoTime } from '@maskito/kit';
import { ClockIcon } from 'lucide-react';

const mask: MaskitoOptions = maskitoTime({ mode: 'HH:MM AA' });

export function Input36() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-36">
				Time input with end icon
			</Label>
			<InputGroup>
				<InputGroupInput id="input-36" type="text" placeholder="--:-- AM" maskito={mask} />
				<InputGroupAddon align="inline-end">
					<ClockIcon />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
