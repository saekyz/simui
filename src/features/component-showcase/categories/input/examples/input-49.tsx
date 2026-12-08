import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input49() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-49">
				Readonly input
			</Label>
			<Input className="read-only:bg-muted" readOnly id="input-49" type="text" value="This is a readonly input" />
		</div>
	);
}
