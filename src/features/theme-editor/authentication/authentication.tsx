import { Button } from '@/components/ui/button';
import { AuthenticationForm } from '@/features/theme-editor/authentication/components/form';

export function AuthenticationExample() {
	return (
		<div className="block size-full">
			<div className="bg-background block h-full overflow-hidden rounded-lg border shadow-md md:shadow-xl">
				<div className="relative container flex h-full flex-1 flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
					<Button className="absolute top-4 right-4 md:top-8 md:right-8" variant="ghost" asChild>
						<a>Login</a>
					</Button>
					<div className="bg-muted text-primary relative hidden h-full flex-col border-r p-10 lg:flex dark:border-r-zinc-800">
						<div className="bg-primary/5 absolute inset-0" />
						<div className="relative z-20 flex items-center text-lg font-medium">
							<svg
								className="mr-2 h-6 w-6"
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round">
								<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
							</svg>{' '}
							Acme Inc
						</div>
						<div className="relative z-20 mt-auto">
							<blockquote className="space-y-2">
								<p className="text-lg">
									“This library has saved me countless hours of work and helped me deliver stunning designs to my
									clients faster than ever before.”
								</p>
								<footer className="text-sm">Sofia Davis</footer>
							</blockquote>
						</div>
					</div>
					<div className="lg:p-8">
						<AuthenticationForm />
					</div>
				</div>
			</div>
		</div>
	);
}
