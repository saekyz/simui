import { GithubIcon } from '@/components/icons/brand-icons';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { isFreeUser } from '@core/models/user-role';
import { useAppearanceStore } from '@core/services/appearance.store';
import { useAuthStore } from '@core/services/auth.store';
import { RiTwitterXFill } from '@remixicon/react';
import { MoonIcon, SquareMenuIcon, SunIcon } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { Authentication } from './authentication';
import { REPO_LINK, X_LINK } from './constants';
import { RegistryVersionMenu } from './registry-version-menu';

export function Header() {
	const appearance = useAppearanceStore((s) => s.appearance);
	const setAppearance = useAppearanceStore((s) => s.setAppearance);
	const user = useAuthStore((s) => s.user);
	const isFreePlan = isFreeUser(user);
	const ThemeIcon = appearance === 'light' ? SunIcon : MoonIcon;

	return (
		<header className="mx-auto flex justify-center pt-3">
			<div className="supports-backdrop-blur:bg-background/90 bg-background/40 z-40 flex h-14 w-full max-w-7xl items-center justify-between rounded-2xl border px-2 shadow-xs backdrop-blur-lg sm:px-8">
				<div className="mr-4 flex items-center gap-2">
					<a className="relative flex items-center gap-2" href="/">
						<img src="/assets/logos/logo-base.svg" alt="Magic UI" className="h-10 w-10" />
						<span className="text-foreground hidden font-bold md:inline-block">Sim UI</span>
					</a>
					<RegistryVersionMenu />
				</div>
				<div className="mr-4 flex gap-1">
					<NavLink
						to="/components"
						className={({ isActive }) =>
							cn(
								'text-foreground relative hidden cursor-pointer items-center rounded-lg px-3 py-2 text-sm sm:inline-flex',
								isActive && 'bg-muted font-medium',
							)
						}>
						Components
					</NavLink>
					<NavLink
						to="/theme-editor"
						className={({ isActive }) =>
							cn(
								'relative hidden cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-medium transition-transform duration-200 hover:scale-105 sm:inline-flex',
								isActive && 'bg-muted',
							)
						}>
						<span className="bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
							Theme
						</span>
						<span className="ml-0.5 inline-block animate-bounce text-[0.65rem]">✨</span>
					</NavLink>
				</div>
				<div className="flex items-center justify-between gap-2 md:justify-end">
					<div className="bg-border hidden h-6 w-px sm:inline-flex" />
					<nav>
						<Button size="icon" variant="ghost" type="button" onClick={() => window.open(X_LINK, '_blank')}>
							<RiTwitterXFill className="text-primary size-4" />
						</Button>
					</nav>
					<nav>
						<Button size="icon" variant="ghost" type="button" onClick={() => window.open(REPO_LINK, '_blank')}>
							<GithubIcon className="text-primary size-4" />
						</Button>
					</nav>
					<div className="bg-border hidden h-6 w-px sm:inline-flex" />
					<nav className="flex items-center gap-1">
						<Button
							size="icon"
							variant="ghost"
							type="button"
							aria-label="Toggle theme"
							onClick={() => setAppearance(appearance === 'light' ? 'dark' : 'light')}>
							<ThemeIcon className="text-primary size-4" />
						</Button>
					</nav>
					<nav className="flex items-center gap-1 sm:hidden">
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button size="icon" variant="ghost" type="button" aria-label="Header menu">
									<SquareMenuIcon className="text-primary size-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent>
								<DropdownMenuItem asChild>
									<Link to="/components">Components</Link>
								</DropdownMenuItem>
								<DropdownMenuItem asChild>
									<Link to="/theme-editor">Theme</Link>
								</DropdownMenuItem>
								{isFreePlan && (
									<DropdownMenuItem asChild>
										<Link to="/pricing">⚡ Upgrade to Pro</Link>
									</DropdownMenuItem>
								)}
							</DropdownMenuContent>
						</DropdownMenu>
					</nav>
					<Authentication />
				</div>
			</div>
		</header>
	);
}
