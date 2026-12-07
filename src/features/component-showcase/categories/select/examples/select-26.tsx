import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const timezones = Intl.supportedValuesOf('timeZone');

export function Select26() {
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
					<FieldLabel htmlFor="select-26">Timezone select</FieldLabel>
					<Select scrollable="true" defaultValue="Asia/Saigon">
						<SelectTrigger className="w-full" id="select-26">
							<SelectValue placeholder="Select an option" />
						</SelectTrigger>
						<SelectContent
							className="max-h-96 [&>div]:[scrollbar-width:none] [&>div]:[-ms-overflow-style:none] [&>div]:[-webkit-overflow-scrolling:touch] [&>div]:[&::-webkit-scrollbar]:hidden"
							showScroll>
							<SelectGroup>
								{formattedTimezones.map((timezone, index) => (
									<SelectItem key={timezone.label} value={timezone.value}>
										{timezone.label}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</Field>
			</FieldGroup>
		</div>
	);
}
