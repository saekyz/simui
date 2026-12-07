import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Select25() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 ease relative gap-0 rounded-md border shadow-xs transition-[color,box-shadow] duration-150 outline-none focus-within:ring-[3px] has-[select:disabled]:cursor-not-allowed has-[select:disabled]:opacity-50 has-[select:is(:disabled)_*]:pointer-events-none motion-reduce:transition-none">
					<FieldLabel className="text-foreground block px-3 pt-2 text-xs font-medium" htmlFor="select-25">
						Select with inset label
					</FieldLabel>
					<Select>
						<SelectTrigger
							className="w-full border-none bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
							id="select-25">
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
