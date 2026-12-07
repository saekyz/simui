import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { useMaskito } from '@maskito/react';

const cvcMask: MaskitoOptions = {
	mask: [...new Array(3).fill(/\d/)],
};

export function Input46() {
	const maskitoRef = useMaskito({ options: cvcMask });
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-46">
				CVC Code
			</Label>
			<Input id="input-46" type="text" placeholder="CVC" ref={maskitoRef} />
		</div>
	);
}
