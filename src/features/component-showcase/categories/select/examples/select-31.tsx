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
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface Option {
	value: string;
	label: string;
	style: string;
}
const options: Option[] = [
	{ value: 'user1', label: 'Alan Cooper', style: 'bg-indigo-400/20 text-indigo-500' },
	{ value: 'user2', label: 'Phoenix Baker', style: 'bg-yellow-400/20 text-yellow-500' },
	{ value: 'user3', label: 'Candice Wu', style: 'bg-blue-400/20 text-blue-500' },
	{ value: 'user4', label: 'Olivia Rhye', style: 'bg-gray-400/20 text-gray-500' },
	{ value: 'user5', label: 'Jane Smith', style: 'bg-red-400/20 text-red-500' },
];

export function Select31() {
	const [value, setValue] = useState<Option>(options[0]);
	const findOption = (next: string) => options.find((item) => item.value === next) ?? value;
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-31">Select with placeholder avatar</FieldLabel>
					<Select value={value.value} onValueChange={(next) => setValue(findOption(next))}>
						<SelectTrigger className="w-full" id="select-31">
							<SelectValue>
								<span className="flex items-center gap-2">
									<PlaceholderAvatar option={value} />
									<span className="truncate">{value.label}</span>
								</span>
							</SelectValue>
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectLabel>Engineering team</SelectLabel>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option.value!}>
										<span className="flex items-center gap-2">
											<PlaceholderAvatar option={option} />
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

function PlaceholderAvatar({ option }: { option: Option }) {
	const computedAvatarClass = (() => {
		return cn(
			'flex size-5 items-center justify-center rounded bg-muted font-medium text-muted-foreground text-xs',
			option.style,
		);
	})();
	const avatarText = (() => {
		return option.label[0].toUpperCase();
	})();
	return (
		<span className={cn(computedAvatarClass)} aria-hidden="true">
			{avatarText}
		</span>
	);
}
