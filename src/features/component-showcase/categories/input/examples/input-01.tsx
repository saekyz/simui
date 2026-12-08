import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input01() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-01">
				Simple input
			</Label>
			<Input id="input-01" type="text" placeholder="Email" />
		</div>
	);
}
