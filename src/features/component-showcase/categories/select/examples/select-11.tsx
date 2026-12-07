import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

const timezones = Intl.supportedValuesOf('timeZone');

export function Select11() {
	const formattedTimezones = (() => {
		return timezones
			.map((timezone) => {
				const formatter = new Intl.DateTimeFormat('en', {
					timeZone: timezone,
					timeZoneName: 'shortOffset',
				});
				const parts = formatter.formatToParts(new Date());
				const offset = parts.find((part) => part.type === 'timeZoneName')?.value || '';
				const modifiedOffset = offset === 'GMT' ? 'GMT+0' : offset;
				return {
					label: `(${modifiedOffset}) ${timezone.replaceAll('_', ' ')}`,
					numericOffset: Number.parseInt(offset.replace('GMT', '').replace('+', '') || '0', 10),
					value: timezone,
				};
			})
			.sort((a, b) => a.numericOffset - b.numericOffset);
	})();
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="native-select-11">Timezone select (native)</FieldLabel>
					<NativeSelect id="native-select-11" defaultValue="Asia/Saigon">
						{formattedTimezones.map((timezone, index) => (
							<NativeSelectOption key={timezone.label} value={timezone.value}>
								{timezone.label}
							</NativeSelectOption>
						))}
					</NativeSelect>
				</Field>
			</FieldGroup>
		</div>
	);
}
