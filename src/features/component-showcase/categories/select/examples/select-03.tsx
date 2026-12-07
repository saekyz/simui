import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { ClockIcon } from 'lucide-react';

export function Select03() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="native-select-03">Select with icon (native)</FieldLabel>
					<div className="group relative">
						<NativeSelect className="[&>select]:ps-9" id="native-select-03">
							<NativeSelectOption value="">00:00 AM - 11:59 PM</NativeSelectOption>
							<NativeSelectOption value="01:00 AM - 12:59 PM">01:00 AM - 12:59 PM</NativeSelectOption>
							<NativeSelectOption value="02:00 AM - 01:59 PM">02:00 AM - 01:59 PM</NativeSelectOption>
							<NativeSelectOption value="03:00 AM - 02:59 PM">03:00 AM - 02:59 PM</NativeSelectOption>
						</NativeSelect>
						<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 group-has-[select[disabled]]:opacity-50">
							<ClockIcon className="size-4" />
						</div>
					</div>
				</Field>
			</FieldGroup>
		</div>
	);
}
