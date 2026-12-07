import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Option {
	label: string;
	description: string;
	value?: string;
}
const options: Option[] = [
	{ label: 'Standard', description: 'Ideal for individuals', value: '1' },
	{ label: 'Pro', description: 'For professional users', value: '2' },
	{ label: 'Enterprise', description: 'Built for large teams', value: '3' },
];

export function Select41() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-41">Select with left text</FieldLabel>
					<Select value={options[0]}>
						<SelectTrigger className="w-full" id="select-41">
							<SelectValue placeholder="Select an option">
								{/* TODO select value template */}
								<span>
									Selected Plan: <span>{value.label}</span>
								</span>
							</SelectValue>
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{options.map((option, index) => (
									<SelectItem key={option.value} value={option}>
										<div className="flex flex-col">
											{option.label}{' '}
											<p className="text-muted-foreground mt-1 block text-xs" data-desc="">
												{option.description}
											</p>
										</div>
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
