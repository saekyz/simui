import { ButtonGroup, ButtonGroupText } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';

export function Input14() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-14">
				Input with start inline add-on
			</Label>
			<ButtonGroup className="w-full">
				<ButtonGroupText className="text-muted-foreground/80 dark:bg-input/30 bg-transparent text-sm font-normal">
					<Label htmlFor="input-14">https://</Label>
				</ButtonGroupText>
				<InputGroup>
					<InputGroupInput id="input-14" type="text" placeholder="google.com" />
				</InputGroup>
			</ButtonGroup>
		</div>
	);
}
