import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from '@/components/ui/select';
import { cn } from '@/lib/utils';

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

function Select31() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-31">Select with placeholder avatar</FieldLabel>
					<Select value={options[0]}>
						<SelectTrigger className="w-full" id="select-31">
							{/* TODO select value template */}
							<span className="flex items-center gap-2">
								<PlaceholderAvatar option={value} />
								<span className="truncate">{value.label}</span>
							</span>
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectLabel>Engineering team</SelectLabel>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option}>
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

export function PlaceholderAvatar({ option }: { option: Option }) {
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
		<div>
			<span className={cn(computedAvatarClass)} aria-hidden="true">
				{avatarText}
			</span>
		</div>
	);
}
