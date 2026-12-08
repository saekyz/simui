import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoDate } from '@maskito/kit';
import { useMaskito } from '@maskito/react';

const mask: MaskitoOptions = maskitoDate({ mode: 'mm/dd/yyyy', separator: '/' });

export function Input33() {
	const maskitoRef = useMaskito({ options: mask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-33">
				Date input
			</Label>
			<Input id="input-33" type="text" placeholder="mm/dd/yyyy" ref={maskitoRef} />
		</div>
	);
}
