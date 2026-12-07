import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select19() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-19">Disabled select</FieldLabel>
					<Select defaultValue="Angular" disabled>
						<SelectTrigger className="w-full" id="select-19">
							<SelectValue placeholder="Select an option" />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectItem value="Angular">Angular</SelectItem>
								<SelectItem value="React">React</SelectItem>
								<SelectItem value="Vue">Vue</SelectItem>
								<SelectItem value="Svelte">Svelte</SelectItem>
							</SelectGroup>
						</SelectContent>
					</Select>
				</Field>
			</FieldGroup>
		</div>
	);
}
