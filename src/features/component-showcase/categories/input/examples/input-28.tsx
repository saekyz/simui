import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input28() {
	return (
		<div className="w-full max-w-[350px]">
			<div className="group relative">
				<Label
					className="bg-background text-foreground absolute start-1 top-0 block -translate-y-1/2 px-2 text-xs group-has-disabled:opacity-50"
					htmlFor="input-28">
					Input with overlapping label
				</Label>
				<Input id="input-28" type="text" placeholder="Email" />
			</div>
		</div>
	);
}
