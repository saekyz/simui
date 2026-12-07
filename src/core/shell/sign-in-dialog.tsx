import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Link } from 'react-router';
import { GoogleSigninButton } from './google-signin-button';

const TAB_CLASS =
	"dark:data-[state=active]:bg-input data-[state=active]:border-input dark:data-[state=active]:text-foreground dark:text-muted-foreground data-[state=active]:bg-background focus-visible:border-ring focus-visible:outline-ring focus-visible:ring-ring/50 text-foreground -my-px inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-base";

export interface SignInDialogProps {
	/** Hides the default "Sign In" trigger button (the dialog is then controlled through `open`). */
	hideButton?: boolean;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
}

export function SignInDialog({ hideButton = false, open, onOpenChange }: SignInDialogProps) {
	const [internalOpen, setInternalOpen] = useState(false);
	const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
	const isOpen = open ?? internalOpen;

	const handleOpenChange = (next: boolean) => {
		if (next) setMode('signIn');
		setInternalOpen(next);
		onOpenChange?.(next);
	};

	const dialogTitle = mode === 'signIn' ? 'Sign in to SimUI' : 'Create your SimUI account';
	const dialogDescription =
		mode === 'signIn'
			? 'Welcome back! Sign in with your Google account to get started.'
			: 'Sign up with your Google account to get started.';
	const buttonLabel = mode === 'signIn' ? 'Sign in with Google' : 'Sign up with Google';
	const legalLinks = (
		<>
			<Link to="/terms-and-conditions" className="hover:text-primary underline">
				Terms & Conditions
			</Link>{' '}
			and{' '}
			<Link to="/privacy-policy" className="hover:text-primary underline">
				Privacy Policy
			</Link>
		</>
	);

	return (
		<Dialog open={isOpen} onOpenChange={handleOpenChange}>
			{!hideButton && (
				<DialogTrigger asChild>
					<Button id="login-button" variant="default" size="sm">
						Sign In
					</Button>
				</DialogTrigger>
			)}
			<DialogContent className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-[400px] max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg sm:max-h-[min(640px,80vh)] sm:max-w-[400px] sm:min-w-[400px]">
				<div className="flex flex-col items-center gap-1">
					<div className="flex shrink-0 items-center justify-center rounded-full border p-2">
						<svg width="36" height="36" viewBox="0 0 36 36" className="fill-primary" xmlns="http://www.w3.org/2000/svg">
							<g clipPath="url(#clip0_380_1629)">
								<path
									fillRule="evenodd"
									clipRule="evenodd"
									d="M8.47059 9C3.79241 9 0 12.7722 0 17.4255C0 22.0788 3.79241 25.8511 8.47059 25.8511H27.5294C32.2076 25.8511 36 22.0788 36 17.4255C36 12.7722 32.2076 9 27.5294 9H8.47059ZM4.23529 17.4255C4.23529 15.0989 6.1315 13.2128 8.47059 13.2128H27.5294C29.8685 13.2128 31.7647 15.0989 31.7647 17.4255C31.7647 19.7521 29.8685 21.6383 27.5294 21.6383H8.47059C6.1315 21.6383 4.23529 19.7521 4.23529 17.4255ZM6.35294 17.4255C6.35294 16.2622 7.30104 15.3191 8.47059 15.3191H27.1444C28.3139 15.3191 29.2621 16.2622 29.2621 17.4255C29.2621 18.5889 28.3139 19.5319 27.1444 19.5319H8.47059C7.30104 19.5319 6.35294 18.5889 6.35294 17.4255Z"
									fill="currentColor"
								/>
							</g>
							<defs>
								<clipPath id="clip0_380_1629">
									<rect width="36" height="16.8511" fill="white" transform="translate(0 9)" />
								</clipPath>
							</defs>
						</svg>
					</div>
					<DialogHeader>
						<h2 className="mb-0 text-center text-lg font-semibold">{dialogTitle}</h2>
						<DialogDescription className="text-center">{dialogDescription}</DialogDescription>
					</DialogHeader>
					<div className="mt-4 flex w-full flex-col gap-4">
						<GoogleSigninButton buttonLabel={buttonLabel} />
						<Separator className="my-2" />
						<div className="bg-muted border-input flex h-8 w-full rounded-md border">
							<button
								type="button"
								className={cn(TAB_CLASS, '-ml-px')}
								data-state={mode === 'signIn' ? 'active' : 'inactive'}
								onClick={() => setMode('signIn')}>
								Sign in
							</button>
							<button
								type="button"
								className={cn(TAB_CLASS, '-mr-px')}
								data-state={mode === 'signUp' ? 'active' : 'inactive'}
								onClick={() => setMode('signUp')}>
								Sign up
							</button>
						</div>
						<span className="text-muted-foreground text-center text-xs">
							{mode === 'signUp' ? 'By signing up you agree to our ' : 'By signing in you accept our '}
							{legalLinks}
						</span>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
