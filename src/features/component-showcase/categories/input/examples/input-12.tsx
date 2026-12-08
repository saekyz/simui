import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input12() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-12">
				Input with end inline add-on
			</Label>
			<InputGroup>
				<InputGroupInput id="input-12" type="text" placeholder="www.google" />
				<InputGroupAddon align="inline-end">
					<div className="text-muted-foreground/80 text-sm font-normal">.com</div>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
