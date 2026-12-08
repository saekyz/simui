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

export function Select22() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-22">Select with separator</FieldLabel>
					<Select defaultValue="Angular" required>
						<SelectTrigger className="w-full" id="select-22">
							<SelectValue placeholder="Select an option" />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectLabel>Frontend Frameworks</SelectLabel>
								<SelectItem value="Angular">Angular</SelectItem>
								<SelectItem value="React">React</SelectItem>
								<SelectItem value="Vue">Vue</SelectItem>
								<SelectItem value="Svelte">Svelte</SelectItem>
							</SelectGroup>
							<div className="mx-0" />
							<SelectGroup>
								<SelectLabel>Backend Frameworks</SelectLabel>
								<SelectItem value="Node.js">Node.js</SelectItem>
								<SelectItem value="Django">Django</SelectItem>
								<SelectItem value="Ruby on Rails">Ruby on Rails</SelectItem>
								<SelectItem value="Spring">Spring</SelectItem>
							</SelectGroup>
						</SelectContent>
					</Select>
				</Field>
			</FieldGroup>
		</div>
	);
}
