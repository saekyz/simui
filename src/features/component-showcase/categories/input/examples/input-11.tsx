import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input11() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-11">
				Input with start inline add-on
			</Label>
			<InputGroup>
				<InputGroupInput id="input-11" type="text" placeholder="google.com" />
				<InputGroupAddon>
					<div className="text-muted-foreground/80 text-sm font-normal">https://</div>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
