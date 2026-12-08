import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

export function Select09() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel className="gap-0.5" htmlFor="native-select-09">
						Required select (native) <span className="text-destructive">*</span>
					</FieldLabel>
					<NativeSelect id="native-select-09" defaultValue="todo">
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
