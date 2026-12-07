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

interface CountryItem {
	flag: string;
	label: string;
	value: string;
}

interface CountryGroup {
	continent: string;
	items: CountryItem[];
}
const countries: CountryGroup[] = [
	{
		continent: 'America',
		items: [
			{ flag: '🇺🇸', label: 'United States', value: '1' },
			{ flag: '🇨🇦', label: 'Canada', value: '2' },
			{ flag: '🇲🇽', label: 'Mexico', value: '3' },
		],
	},
	{
		continent: 'Africa',
		items: [
			{ flag: '🇿🇦', label: 'South Africa', value: '4' },
			{ flag: '🇳🇬', label: 'Nigeria', value: '5' },
			{ flag: '🇲🇦', label: 'Morocco', value: '6' },
		],
	},
	{
		continent: 'Asia',
		items: [
			{ flag: '🇻🇳', label: 'Vietnam', value: '7' },
			{ flag: '🇯🇵', label: 'Japan', value: '8' },
			{ flag: '🇮🇳', label: 'India', value: '9' },
		],
	},
	{
		continent: 'Europe',
		items: [
			{ flag: '🇬🇧', label: 'United Kingdom', value: '10' },
			{ flag: '🇫🇷', label: 'France', value: '11' },
			{ flag: '🇩🇪', label: 'Germany', value: '12' },
		],
	},
	{
		continent: 'Oceania',
		items: [
			{ flag: '🇦🇺', label: 'Australia', value: '13' },
			{ flag: '🇳🇿', label: 'New Zealand', value: '14' },
		],
	},
];

export function Select29() {
	const [value, setValue] = useState<CountryItem>(countries[2]!.items[0]!);
	const findOption = (next: string) =>
		countries.flatMap((group) => group.items).find((item) => item.value === next) ?? value;
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-29">Select with flag</FieldLabel>
					<Select value={value.value} onValueChange={(next) => setValue(findOption(next))}>
						<SelectTrigger className="h-9 w-full" id="select-29">
							<SelectValue>
								<div className="flex items-center gap-x-2">
									<span className="text-lg leading-none">{value.flag}</span>
									<span className="truncate">{value.label}</span>
								</div>
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="max-h-96 [&>div]:[scrollbar-width:none] [&>div]:[-ms-overflow-style:none] [&>div]:[-webkit-overflow-scrolling:touch] [&>div]:[&::-webkit-scrollbar]:hidden">
							{countries.map((country, index) => (
								<SelectGroup key={country.continent}>
									<SelectLabel>{country.continent}</SelectLabel>
									{country.items.map((item, index) => (
										<SelectItem key={item.label} className="gap-2" value={item.value}>
											<span className="text-lg leading-none">{item.flag}</span>
											<span className="truncate">{item.label}</span>
										</SelectItem>
									))}
								</SelectGroup>
							))}
						</SelectContent>
					</Select>
				</Field>
			</FieldGroup>
		</div>
	);
}
