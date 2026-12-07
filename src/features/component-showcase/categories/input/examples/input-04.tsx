import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input04() {
	return (
		<div className="w-full max-w-[350px]">
			<div className="mb-2 flex items-center justify-between text-sm">
				<Label htmlFor="input-04">Input with hint</Label>
				<span className="text-muted-foreground">Optional</span>
			</div>
			<Input id="input-04" type="text" placeholder="Email" />
		</div>
	);
}
