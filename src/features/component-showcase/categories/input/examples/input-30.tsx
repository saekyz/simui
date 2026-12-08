import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input30() {
	return (
		<div className="w-full max-w-[350px]">
			<InputGroup>
				<InputGroupInput id="input-30" type="text" placeholder="Email" />
				<InputGroupAddon align="block-start">
					<Label className="text-foreground text-xs" htmlFor="input-30">
						Input with insert label
					</Label>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
