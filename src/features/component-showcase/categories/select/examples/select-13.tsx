import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select13() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 ease relative gap-0 rounded-md border shadow-xs transition-[color,box-shadow] duration-150 outline-none focus-within:ring-[3px] has-[select:disabled]:cursor-not-allowed has-[select:disabled]:opacity-50 has-[select:is(:disabled)_*]:pointer-events-none motion-reduce:transition-none">
					<FieldLabel className="text-foreground block px-3 pt-2 text-xs font-medium" htmlFor="native-select-13">
						Select with inset label (native)
					</FieldLabel>
					<NativeSelect
						className="shadow-none [&>select]:border-none [&>select]:bg-transparent [&>select]:focus-visible:ring-0 [&>select]:focus-visible:ring-offset-0"
						id="native-select-13"
						defaultValue="placeholder">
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
