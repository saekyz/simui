import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FrameworkOption {
	label: string;
	value: string;
}
const frameworkOptions: FrameworkOption[] = [
	{ label: 'Next.js', value: 'next' },
	{ label: 'Vite', value: 'vite' },
	{ label: 'Remix', value: 'remix' },
	{ label: 'Astro', value: 'astro' },
];

export function Card09() {
	const itemToString = (value: string) => frameworkOptions.find((d) => d.value === value)?.label ?? '';
	return (
		<div>
			<section className="bg-muted flex w-80 flex-col gap-4 rounded-2xl px-1.5 pb-1.5 shadow-none">
				<CardHeader className="flex-col items-start px-6 pt-4">
					<CardTitle>Create project</CardTitle>
					<CardDescription>Deploy your new project in one-click.</CardDescription>
				</CardHeader>
				<Card className="w-full shadow-none">
					<CardContent>
						<FieldSet>
							<FieldGroup className="gap-4">
								<Field className="gap-2">
									<FieldLabel htmlFor="field-input-name">Name</FieldLabel>
									<Input id="field-input-name" type="text" placeholder="Project name" />
								</Field>
								<Field className="gap-2">
									<FieldLabel htmlFor="field-select-framework">Framework</FieldLabel>
									<Select>
										<SelectTrigger className="w-full" id="field-select-framework">
											<SelectValue placeholder="Choose a framework" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												{frameworkOptions.map((framework, index) => (
													<SelectItem key={framework.value} value={framework.value}>
														{framework.label}
													</SelectItem>
												))}
											</SelectGroup>
										</SelectContent>
									</Select>
								</Field>
								<Field>
									<Button className="w-full" type="submit">
										Deploy
									</Button>
								</Field>
							</FieldGroup>
						</FieldSet>
					</CardContent>
				</Card>
			</section>
		</div>
	);
}
