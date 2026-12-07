import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';

interface Option {
	value: string;
	label: string;
	avatarUrl: string;
}
const options: Option[] = [
	{ value: 'user1', label: 'Candice Wu', avatarUrl: 'candice-wu.jpg' },
	{ value: 'user2', label: 'Olivia Rhye', avatarUrl: 'olivia-rhye.jpg' },
	{ value: 'user3', label: 'Phoenix Baker', avatarUrl: 'phoenix-baker.jpg' },
];

export function Select30() {
	const [value, setValue] = useState<Option>(options[0]);
	const findOption = (next: string) => options.find((item) => item.value === next) ?? value;
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-30">Select with avatar</FieldLabel>
					<Select value={value.value} onValueChange={(next) => setValue(findOption(next))}>
						<SelectTrigger className="w-full" id="select-30">
							<SelectValue>
								<span className="flex items-center gap-2">
									<img className="size-5 rounded" src={'/assets/avatars/' + value.avatarUrl} alt={value.label} />
									<span className="truncate">{value.label}</span>
								</span>
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="[&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]>span>svg]:shrink-0">
							<SelectGroup>
								<SelectLabel>Marketing team</SelectLabel>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option.value!}>
										<span className="flex items-center gap-2">
											<img className="size-5 rounded" src={'/assets/avatars/' + option.avatarUrl} alt={option.label} />
											<span className="truncate">{option.label}</span>
										</span>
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
