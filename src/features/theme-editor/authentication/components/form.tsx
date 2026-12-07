import { GithubIcon } from '@/components/icons/brand-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LoaderCircleIcon } from 'lucide-react';
import { useState } from 'react';

export function AuthenticationForm() {
	const [isLoading, setIsLoading] = useState(false);
	function send() {
		setIsLoading(true);
		setTimeout(() => setIsLoading(false), 3000);
	}
	return (
		<div className="block">
			<div className="mx-auto w-full justify-center space-y-6 sm:w-[350px]">
				<div className="space-y-2 text-center">
					<h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
					<p className="text-muted-foreground text-sm">Enter your email below to create your account</p>
				</div>
				<div className="grid gap-6">
					<form
						onSubmit={(event) => {
							event.preventDefault();
							send();
						}}>
						<Label className="sr-only" htmlFor="email">
							Email
						</Label>
						<Input
							className="w-full"
							placeholder="Email"
							type="email"
							id="email"
							placeholder="name@example.com"
							autoComplete="off"
						/>
						<Button className="mt-2 w-full" type="submit" disabled={isLoading}>
							{isLoading ? <LoaderCircleIcon className="mr-2 size-4 animate-spin motion-reduce:animate-none" /> : null}{' '}
							Sign In with Email
						</Button>
					</form>
					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<span className="w-full border-t" />
						</div>
						<div className="relative flex justify-center text-xs uppercase">
							<span className="bg-background text-muted-foreground px-2">Or continue with</span>
						</div>
					</div>
					<Button variant="outline" disabled={isLoading}>
						{isLoading ? (
							<LoaderCircleIcon className="mr-2 size-4 animate-spin motion-reduce:animate-none" />
						) : (
							<GithubIcon className="mr-2 size-4" />
						)}{' '}
						GitHub
					</Button>
				</div>
				<p className="text-muted-foreground text-center text-sm sm:px-8">
					By clicking continue, you agree to our{' '}
					<a className="hover:text-primary cursor-pointer underline underline-offset-4">Terms of Service</a> and{' '}
					<a className="hover:text-primary cursor-pointer underline underline-offset-4">Privacy Policy</a> .
				</p>
			</div>
		</div>
	);
}
