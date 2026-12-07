import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
	AlertCircleIcon,
	CirclePauseIcon,
	ClockIcon,
	SquareCheckIcon,
	SquareXIcon,
	type LucideIcon,
} from 'lucide-react';

interface Option {
	value: string;
	label: string;
	icon: LucideIcon;
	iconColor: LucideIcon;
}
const options: Option[] = [
	{ value: 'completed', label: 'Completed', icon: SquareCheckIcon, iconColor: 'text-emerald-500' },
	{ value: 'in-progress', label: 'In Progress', icon: ClockIcon, iconColor: 'text-yellow-500' },
	{ value: 'on-hold', label: 'On Hold', icon: CirclePauseIcon, iconColor: 'text-blue-500' },
	{ value: 'cancelled', label: 'Cancelled', icon: SquareXIcon, iconColor: 'text-gray-500' },
	{ value: 'failed', label: 'Failed', icon: AlertCircleIcon, iconColor: 'text-red-500' },
];

export function Select28() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-28">Simple select with icon</FieldLabel>
					<Select value={options[0]}>
						<SelectTrigger className="w-full" id="select-28">
							{/* TODO select value template */}
							<span className="flex items-center gap-2">
								<value.icon className={cn('size-4', value.iconColor)} />
								<span className="truncate">{value.label}</span>
							</span>
						</SelectTrigger>
						<SelectContent className="[&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]>span>svg]:shrink-0">
							<SelectGroup>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option}>
										<span className="flex items-center gap-2">
											<option.icon className={cn('size-4', option.iconColor)} />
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
