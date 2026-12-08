import { ButtonGroup, ButtonGroupText } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input15() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-15">
				Input with end inline add-on
			</Label>
			<ButtonGroup className="w-full">
				<InputGroup>
					<InputGroupInput id="input-15" type="text" placeholder="google.com" />
				</InputGroup>
				<ButtonGroupText className="text-muted-foreground/80 dark:bg-input/30 bg-transparent text-sm font-normal">
					<Label htmlFor="input-15">.com</Label>
				</ButtonGroupText>
			</ButtonGroup>
		</div>
	);
}
