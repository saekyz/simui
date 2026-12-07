import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { maskitoDate } from '@maskito/kit';

const mask: MaskitoOptions = maskitoDate({ mode: 'mm/dd', separator: ' / ' });

export function Input45() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-45">
				Expiry date
			</Label>
			<Input id="input-45" type="text" placeholder="mm / dd" maskito={mask} />
		</div>
	);
}
