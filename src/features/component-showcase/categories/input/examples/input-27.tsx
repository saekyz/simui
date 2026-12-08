import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input27() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-27">
				File input
			</Label>
			<Input
				className="file:border-input p-0 pe-3 file:me-3 file:h-full file:border-0 file:border-e file:px-2"
				id="input-27"
				type="file"
			/>
		</div>
	);
}
