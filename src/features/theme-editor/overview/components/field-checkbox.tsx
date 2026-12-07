import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldLabel, FieldSet } from '@/components/ui/field';

export function FieldCheckbox() {
	return (
		<div>
			<FieldSet>
				<FieldLabel htmlFor="exp-checkbox">
					<Field orientation="horizontal">
						<Checkbox id="exp-checkbox" checked={true} />
						<FieldLabel htmlFor="exp-checkbox">I agree to the terms and conditions</FieldLabel>
					</Field>
				</FieldLabel>
			</FieldSet>
		</div>
	);
}
