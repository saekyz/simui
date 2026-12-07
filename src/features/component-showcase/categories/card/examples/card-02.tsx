import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export function Card02() {
	return (
		<div>
			<Card className="w-80 gap-4">
				<CardHeader>
					<div className="flex items-center justify-between gap-2">
						<CardTitle>Login to your account</CardTitle>
						<Button className="text-muted-foreground" size="sm" variant="link">
							Sign up
						</Button>
					</div>
				</CardHeader>
				<CardContent>
					<FieldSet>
						<FieldGroup className="gap-4">
							<Field className="gap-2">
								<FieldLabel htmlFor="field-input-email">Email</FieldLabel>
								<Input id="field-input-email" type="email" placeholder="Enter your email" />
							</Field>
							<Field className="gap-2">
								<FieldLabel htmlFor="field-input-password">Password</FieldLabel>
								<Input id="field-input-password" type="password" placeholder="Enter your password" />
							</Field>
						</FieldGroup>
					</FieldSet>
				</CardContent>
				<CardFooter className="flex-col items-start gap-4">
					<Button className="w-full" type="submit">
						Login
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
