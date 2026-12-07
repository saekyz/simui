import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoTime } from '@maskito/kit';
import { useMaskito } from '@maskito/react';

const mask: MaskitoOptions = maskitoTime({ mode: 'HH:MM AA' });

export function Input34() {
	const maskitoRef = useMaskito({ options: mask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-34">
				Time input
			</Label>
			<Input id="input-34" type="text" placeholder="--:-- AM" ref={maskitoRef} />
		</div>
	);
}
