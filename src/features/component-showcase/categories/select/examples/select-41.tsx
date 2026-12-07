import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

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
	const [value, setValue] = useState<Option>(options[0]);
	const findOption = (next: string) => options.find((item) => item.value === next) ?? value;
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-41">Select with left text</FieldLabel>
					<Select value={value.value!} onValueChange={(next) => setValue(findOption(next))}>
						<SelectTrigger className="w-full" id="select-41">
							<SelectValue placeholder="Select an option">
								<SelectValue>
									<span>
										Selected Plan: <span>{value.label}</span>
									</span>
								</SelectValue>
							</SelectValue>
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{options.map((option, index) => (
									<SelectItem key={option.value} value={option.value!}>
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
