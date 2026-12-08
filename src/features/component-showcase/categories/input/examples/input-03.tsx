import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input03() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-03">
				Input with helper text
			</Label>
			<Input id="input-03" type="text" placeholder="Email" />
			<p className="text-muted-foreground mt-2 text-xs" role="region" aria-live="polite">
				We won‘t share your email with anyone
			</p>
		</div>
	);
}
