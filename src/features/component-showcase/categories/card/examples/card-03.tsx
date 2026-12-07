import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ShieldAlertIcon } from 'lucide-react';

export function Card03() {
	return (
		<div>
			<Card className="w-80 gap-4">
				<CardHeader className="border-b pb-4!">
					<CardTitle>Login to your account</CardTitle>
					<CardDescription>Enter email and password to login</CardDescription>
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
							<Field>
								<Button className="w-full" type="submit">
									Login
								</Button>
							</Field>
						</FieldGroup>
					</FieldSet>
				</CardContent>
				<CardFooter className="flex-col items-start gap-4 border-t pt-4!">
					<div className="text-muted-foreground flex gap-1 text-xs">
						<ShieldAlertIcon className="mt-0.5 size-3 shrink-0" />
						<p>The information you enter is encrypted and stored securely.</p>
					</div>
				</CardFooter>
			</Card>
		</div>
	);
}
