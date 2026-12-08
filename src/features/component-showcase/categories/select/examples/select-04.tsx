import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select04() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="native-select-04">Select with helper text (native)</FieldLabel>
					<NativeSelect id="native-select-04" defaultValue="angular">
						<NativeSelectOption value="angular">Angular</NativeSelectOption>
						<NativeSelectOption value="react">React</NativeSelectOption>
						<NativeSelectOption value="vue">Vue</NativeSelectOption>
						<NativeSelectOption value="svelte">Svelte</NativeSelectOption>
					</NativeSelect>
					<FieldDescription className="text-xs">Tell us what‘s your favorite Select framework.</FieldDescription>
				</Field>
			</FieldGroup>
		</div>
	);
}
