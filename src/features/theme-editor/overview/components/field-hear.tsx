import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
	FieldTitle,
} from '@/components/ui/field';

interface HearOption {
	label: string;
	value: string;
}
const instanceId = Math.random().toString(36).substring(2, 9);
const _options: HearOption[] = [
	{
		label: 'Social Media',
		value: 'social-media',
	},
	{
		label: 'Search Engine',
		value: 'search-engine',
	},
	{
		label: 'Referral',
		value: 'referral',
	},
	{
		label: 'Other',
		value: 'other',
	},
];

export function FieldHear() {
	function uniqueId(suffix: string): string {
		return `${suffix}-${instanceId}`;
	}
	return (
		<div>
			<Card className="py-4 shadow-none">
				<CardContent>
					<form>
						<FieldGroup>
							<FieldSet className="gap-4">
								<FieldLegend>How did you hear about us?</FieldLegend>
								<FieldDescription className="line-clamp-1">
									Select the option that best describes how you heard about us.
								</FieldDescription>
								<FieldGroup className="flex flex-row flex-wrap gap-2 [--radius:9999rem]">
									{_options.map((option) => (
										<FieldLabel key={option.value} className="w-fit!" htmlFor={uniqueId(option.value)}>
											<Field
												className="gap-1.5 overflow-hidden px-3! py-1.5! transition-all duration-100 ease-linear group-has-data-[state=checked]/field-label:px-2! motion-reduce:transition-none"
												orientation="horizontal">
												<Checkbox
													className="-ml-6 -translate-x-1 rounded-full! transition-all duration-100 ease-linear data-[state=checked]:ml-0 data-[state=checked]:translate-x-0 motion-reduce:transition-none"
													id={uniqueId(option.value)}
													defaultChecked={option.value === 'social-media'}
												/>
												<FieldTitle>{option.label}</FieldTitle>
											</Field>
										</FieldLabel>
									))}
								</FieldGroup>
							</FieldSet>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
