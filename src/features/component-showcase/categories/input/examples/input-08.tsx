import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input08() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-08">
				Disabled input
			</Label>
			<Input id="input-08" type="text" placeholder="Email" disabled />
		</div>
	);
}
