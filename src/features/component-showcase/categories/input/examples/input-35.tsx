import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoTime } from '@maskito/kit';
import { useMaskito } from '@maskito/react';
import { ClockIcon } from 'lucide-react';

const mask: MaskitoOptions = maskitoTime({ mode: 'HH:MM AA' });

export function Input35() {
	const maskitoRef = useMaskito({ options: mask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-35">
				Time input with start icon
			</Label>
			<InputGroup>
				<InputGroupInput id="input-35" type="text" placeholder="--:-- AM" ref={maskitoRef} />
				<InputGroupAddon>
					<ClockIcon />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
