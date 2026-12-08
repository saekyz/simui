import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input07() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-07">
				Input with gray background
			</Label>
			<Input className="bg-muted border-transparent shadow-none" id="input-07" type="text" placeholder="Email" />
		</div>
	);
}
