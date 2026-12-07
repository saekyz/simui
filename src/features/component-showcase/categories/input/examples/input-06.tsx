import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export function Input06() {
	return (
		<div className="w-full max-w-[350px]">
			<Field data-invalid>
				<FieldLabel htmlFor="input-06">Input with helper text</FieldLabel>
				<Input aria-invalid id="input-06" type="email" placeholder="Email" defaultValue="invalid@mail.com" />
				<FieldError>Email is invalid</FieldError>
			</Field>
		</div>
	);
}
