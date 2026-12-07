import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select12() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="group relative gap-2">
					<FieldLabel
						className="bg-background text-foreground absolute start-1 top-0 z-10 block w-fit! -translate-y-1/2 px-2 text-xs font-medium group-has-[select:disabled]:opacity-50"
						htmlFor="native-select-12">
						Select with overlapping label (native)
					</FieldLabel>
					<NativeSelect id="native-select-12" defaultValue="placeholder">
						<NativeSelectOption disabled value="placeholder">
							Select framework
						</NativeSelectOption>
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
