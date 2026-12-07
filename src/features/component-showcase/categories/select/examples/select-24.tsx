import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select24() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="group relative gap-2">
					<FieldLabel
						className="bg-background text-foreground absolute start-1 top-0 z-10 block w-fit! -translate-y-1/2 px-1 text-xs font-medium group-has-[select:disabled]:opacity-50"
						htmlFor="select-24">
						Select with overlapping label
					</FieldLabel>
					<Select>
						<SelectTrigger className="w-full" id="select-24">
							<SelectValue placeholder="Select framework" />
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
