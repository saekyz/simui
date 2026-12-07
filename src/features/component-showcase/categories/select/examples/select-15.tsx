import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select15() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-15">Select with placeholder</FieldLabel>
					<Select>
						<SelectTrigger className="w-full" id="select-15">
							<SelectValue placeholder="Select a framework" />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectItem value="Angular">Angular</SelectItem>
								<SelectItem value="Astro">Astro</SelectItem>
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
