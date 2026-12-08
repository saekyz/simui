import { Link } from 'react-router';

export function Footer() {
	const currentYear = new Date().getFullYear();
	return (
		<footer className="supports-backdrop-blur:bg-background/90 bg-background/40 z-40 mx-auto mt-16 flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 py-8 backdrop-blur-lg sm:flex-row">
			<div className="text-muted-foreground text-sm">© {currentYear} Sim UI</div>
			<div className="flex gap-4 text-sm">
				<Link
					to="/introduction"
					className="text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
					About
				</Link>
				<span className="text-muted-foreground">·</span>
				<Link
					to="/terms-and-conditions"
					className="text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
					Terms & Conditions
				</Link>
				<span className="text-muted-foreground">·</span>
				<Link
					to="/privacy-policy"
					className="text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
					Privacy Policy
				</Link>
			</div>
			<div className="text-muted-foreground text-sm">
				A project by{' '}
				<Link
					className="text-foreground decoration-border font-medium underline underline-offset-4 hover:no-underline"
					to="/author">
					Phuong Tran
				</Link>
			</div>
		</footer>
	);
}
