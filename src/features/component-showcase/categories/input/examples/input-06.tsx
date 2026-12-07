import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export function Input06() {
	return (
		<div className="w-full max-w-[350px]">
			<Field forceInvalid>
				<FieldLabel htmlFor="input-06">Input with helper text</FieldLabel>
				<Input forceInvalid id="input-06" type="email" placeholder="Email" value="invalid@mail.com" />
				<FieldError forceShow={true}>Email is invalid</FieldError>
			</Field>
		</div>
	);
}
