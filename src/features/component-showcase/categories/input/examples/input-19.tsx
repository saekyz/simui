import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input19() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-19">
				Input with end button
			</Label>
			<div className="flex gap-2">
				<Input id="input-19" type="text" placeholder="Email" />
				<Button variant="outline">Send</Button>
			</div>
		</div>
	);
}
