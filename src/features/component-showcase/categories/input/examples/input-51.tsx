import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { useMaskito } from '@maskito/react';

const mask: MaskitoOptions = {
	mask: [/[A-Za-z]/, /[A-Za-z]/, /[0-9]/, /[0-9]/, ' ', /[A-Za-z]/, /[A-Za-z]/, /[A-Za-z]/],
};

export function Input51() {
	const maskitoRef = useMaskito({ options: mask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-51">
				Input with mask
			</Label>
			<Input id="input-51" type="text" placeholder="AA99 AAA" ref={maskitoRef} />
		</div>
	);
}
