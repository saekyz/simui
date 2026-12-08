import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Input29() {
	return (
		<div className="w-full max-w-[350px]">
			<div className="group relative">
				<Label
					className="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:text-foreground absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs motion-reduce:transition-none"
					htmlFor="input-29">
					<span className="bg-background inline-flex px-2">Input with overlapping label</span>
				</Label>
				<Input id="input-29" type="text" placeholder=" " />
			</div>
		</div>
	);
}
