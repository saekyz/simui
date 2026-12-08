import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select08() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="native-select-08">Disabled select (native)</FieldLabel>
					<NativeSelect id="native-select-08" disabled>
						<NativeSelectOption value="">Select status</NativeSelectOption>
						<NativeSelectOption value="todo">Todo</NativeSelectOption>
						<NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
						<NativeSelectOption value="done">Done</NativeSelectOption>
						<NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
					</NativeSelect>
				</Field>
			</FieldGroup>
		</div>
	);
}
