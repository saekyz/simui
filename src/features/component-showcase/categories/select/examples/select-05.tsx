import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select05() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2 [--ring:var(--color-indigo-300)] in-[.dark]:[--ring:var(--color-indigo-900)]">
					<FieldLabel htmlFor="native-select-05">Select with colored border (native)</FieldLabel>
					<NativeSelect id="native-select-05" defaultValue="angular">
						<NativeSelectOption value="angular">Angular</NativeSelectOption>
						<NativeSelectOption value="react">React</NativeSelectOption>
						<NativeSelectOption value="vue">Vue</NativeSelectOption>
						<NativeSelectOption value="svelte">Svelte</NativeSelectOption>
					</NativeSelect>
				</Field>
			</FieldGroup>
		</div>
	);
}
