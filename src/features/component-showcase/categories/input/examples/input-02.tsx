import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input02() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-02">
				Required input <span className="text-destructive">*</span>
			</Label>
			<Input id="input-02" type="text" placeholder="Email" />
		</div>
	);
}
