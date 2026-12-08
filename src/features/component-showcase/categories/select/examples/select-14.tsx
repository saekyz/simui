import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select14() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-14">Simple select with default value</FieldLabel>
					<Select defaultValue="Angular">
						<SelectTrigger className="w-full" id="select-14">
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
