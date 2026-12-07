import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select17() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-17">Select with helper text</FieldLabel>
					<Select defaultValue="Angular">
						<SelectTrigger className="w-full" id="select-17">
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
					<FieldDescription className="text-xs">Tell us what‘s your favorite Select framework.</FieldDescription>
				</Field>
			</FieldGroup>
		</div>
	);
}
