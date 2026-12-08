import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoTime } from '@maskito/kit';
import { useMaskito } from '@maskito/react';

const mask: MaskitoOptions = maskitoTime({ mode: 'HH:MM:SS' });

export function Input52() {
	const maskitoRef = useMaskito({ options: mask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-52">
				Timestamp
			</Label>
			<Input id="input-52" type="text" placeholder="00:00:00" ref={maskitoRef} />
		</div>
	);
}
