import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from '@/components/ui/select';

interface Option {
	value: string;
	label: string;
	avatarUrl: string;
	username: string;
}
const options: Option[] = [
	{ value: 'user1', label: 'Candice Wu', username: '@candicewu', avatarUrl: 'candice-wu.jpg' },
	{ value: 'user2', label: 'Olivia Rhye', username: '@oliviarhye', avatarUrl: 'olivia-rhye.jpg' },
	{ value: 'user3', label: 'Phoenix Baker', username: '@phoenixbaker', avatarUrl: 'phoenix-baker.jpg' },
];

export function Select32() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-32">Select options with portrait</FieldLabel>
					<Select value={options[2]}>
						<SelectTrigger className="h-fit! w-full pl-2" id="select-32">
							{/* TODO select value template */}
							<span className="flex items-center gap-2">
								<img className="size-10 rounded-full" src={'assets/avatars/' + value.avatarUrl} alt={value.label} />
								<span className="text-left">
									<span className="block font-medium">{value.label}</span>
									<span className="text-muted-foreground mt-0.5 block text-xs">{value.username}</span>
								</span>
							</span>
						</SelectTrigger>
						<SelectContent className="[&>button]:h-fit">
							<SelectGroup>
								<SelectLabel>Marketing team</SelectLabel>
								{options.map((option, index) => (
									<SelectItem key={option.label} value={option}>
										<span className="flex items-center gap-2">
											<img
												className="size-10 rounded-full"
												src={'assets/avatars/' + option.avatarUrl}
												alt={option.label}
											/>
											<span className="text-left">
												<span className="block font-medium">{option.label}</span>
												<span className="text-muted-foreground mt-0.5 block text-left text-xs">{option.username}</span>
											</span>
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
