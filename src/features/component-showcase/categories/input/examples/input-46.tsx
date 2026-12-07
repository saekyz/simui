import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';

const cvcMask: MaskitoOptions = {
	mask: [...new Array(3).fill(/\d/)],
};

export function Input46() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-46">
				CVC Code
			</Label>
			<Input id="input-46" type="text" placeholder="CVC" maskito={cvcMask} />
		</div>
	);
}
