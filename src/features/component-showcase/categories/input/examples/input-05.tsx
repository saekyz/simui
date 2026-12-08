import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input05() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-05">
				Input with colored border and ring
			</Label>
			<Input
				className="[--ring:var(--color-indigo-300)] in-[.dark]:[--ring:var(--color-indigo-900)]"
				id="input-05"
				type="text"
				placeholder="Email"
			/>
		</div>
	);
}
