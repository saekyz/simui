import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select06() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2 [--ring:var(--color-indigo-300)] in-[.dark]:[--ring:var(--color-indigo-900)]">
					<FieldLabel htmlFor="native-select-06">Select with error (native)</FieldLabel>
					<NativeSelect id="native-select-06" defaultValue="angular" aria-invalid="true">
						<NativeSelectOption value="angular">Angular</NativeSelectOption>
						<NativeSelectOption value="react">React</NativeSelectOption>
						<NativeSelectOption value="vue">Vue</NativeSelectOption>
						<NativeSelectOption value="svelte">Svelte</NativeSelectOption>
					</NativeSelect>
					<FieldError className="text-xs">Selected option is invalid.</FieldError>
				</Field>
			</FieldGroup>
		</div>
	);
}
