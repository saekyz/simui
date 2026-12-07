import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { type ClassValue } from 'clsx';
import { useState } from 'react';

interface Option {
	value: string;
	label: string;
	dotColor: string;
}
const options: Option[] = [
	{ value: 'completed', label: 'Completed', dotColor: 'fill-emerald-500' },
	{ value: 'in-progress', label: 'In Progress', dotColor: 'fill-yellow-500' },
	{ value: 'on-hold', label: 'On Hold', dotColor: 'fill-blue-500' },
	{ value: 'cancelled', label: 'Cancelled', dotColor: 'fill-gray-500' },
	{ value: 'failed', label: 'Failed', dotColor: 'fill-red-500' },
];

export function Select27() {
	const [value, setValue] = useState<Option>(options[0]);
	const findOption = (next: string) => options.find((item) => item.value === next) ?? value;
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-27">Simple select with status indicator</FieldLabel>
					<Select value={value.value} onValueChange={(next) => setValue(findOption(next))}>
						<SelectTrigger className="w-full" id="select-27">
							<SelectValue>
								<span className="flex items-center gap-2">
									<StatusDot className={cn(value.dotColor)} />
									<span className="truncate">{value.label}</span>
								</span>
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="[&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]>span>svg]:shrink-0">
							<SelectGroup>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option.value!}>
										<span className="flex items-center gap-2">
											<StatusDot className={cn(option.dotColor)} />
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

function StatusDot({ className }: { className?: ClassValue }) {
	return (
		<div className="flex items-center gap-2">
			<svg
				className={cn(className)}
				aria-hidden="true"
				fill="currentColor"
				height="8"
				viewBox="0 0 8 8"
				width="8"
				xmlns="http://www.w3.org/2000/svg">
				<circle cx="4" cy="4" r="4" />
			</svg>
		</div>
	);
}
