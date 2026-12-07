import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select';

export function Select10() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="native-select-10">Select with option groups (native)</FieldLabel>
					<NativeSelect id="native-select-10">
						<NativeSelectOption value="">Select department</NativeSelectOption>
						<NativeSelectOptGroup label="Engineering">
							<NativeSelectOption value="frontend">Frontend</NativeSelectOption>
							<NativeSelectOption value="backend">Backend</NativeSelectOption>
							<NativeSelectOption value="devops">DevOps</NativeSelectOption>
						</NativeSelectOptGroup>
						<NativeSelectOptGroup label="Sales">
							<NativeSelectOption value="sales-rep">Sales Rep</NativeSelectOption>
							<NativeSelectOption value="account-manager">Account Manager</NativeSelectOption>
							<NativeSelectOption value="sales-director">Sales Director</NativeSelectOption>
						</NativeSelectOptGroup>
					</NativeSelect>
				</Field>
			</FieldGroup>
		</div>
	);
}
