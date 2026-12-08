import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from '@/components/ui/popover';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRegistryVersion } from '@core/services/registry-version.store';
import { ArrowRightIcon, ChevronDownIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';

/** Name of the headless library whose exact version identifies a registry release. */
export const REGISTRY_LIBRARY_NAME = 'Radix UI';

export function RegistryVersionMenu() {
	const registry = useRegistryVersion();
	const location = useLocation();
	const [open, setOpen] = useState(false);

	// Close on navigation.
	useEffect(() => setOpen(false), [location.pathname]);

	const badgeValue = registry.isLoading
		? '…'
		: registry.hasError
			? 'Unavailable'
			: `v${registry.selectedVersion ?? '—'}`;
	const badgeAriaLabel = registry.selectedVersion
		? `${REGISTRY_LIBRARY_NAME} ${registry.selectedVersion}. Change version`
		: `Choose a ${REGISTRY_LIBRARY_NAME} version`;

	const selectVersion = (value: string) => {
		registry.selectVersion(value);
		setOpen(false);
	};

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Badge asChild variant="outline" className="hover:bg-muted cursor-pointer" aria-label={badgeAriaLabel}>
					<button type="button">
						<span>{badgeValue}</span>
						<ChevronDownIcon className="size-3" aria-hidden="true" />
					</button>
				</Badge>
			</PopoverTrigger>
			<PopoverContent align="start" className="w-[min(22rem,calc(100vw-2rem))]">
				<PopoverHeader>
					<PopoverTitle>Source compatibility</PopoverTitle>
					<PopoverDescription>
						The selected {REGISTRY_LIBRARY_NAME} release controls distributed source and installation commands. Live
						previews use the current SimUI implementation.
					</PopoverDescription>
				</PopoverHeader>
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor="registry-version" className="text-foreground text-sm font-medium">
						{REGISTRY_LIBRARY_NAME} version
					</label>
					{registry.isLoading ? (
						<p className="text-muted-foreground text-sm">Loading published versions…</p>
					) : registry.hasError ? (
						<p className="text-muted-foreground text-sm">Published versions are temporarily unavailable.</p>
					) : (
						<Select value={registry.selectedVersion ?? undefined} onValueChange={selectVersion}>
							<SelectTrigger
								id="registry-version"
								aria-label={`${REGISTRY_LIBRARY_NAME} version`}
								className="focus-visible:ring-ring w-full focus-visible:ring-2">
								<SelectValue placeholder="Select a version" />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{registry.releases.map((release) => (
										<SelectItem key={release.version} value={release.version}>
											{release.version}
											{release.version === registry.manifest?.latest && (
												<span className="text-muted-foreground text-xs">Latest</span>
											)}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					)}
				</div>
				{registry.isReady && (
					<section className="border-border border-t" aria-labelledby="registry-changelog-title">
						<Button asChild size="sm" variant="outline" className="mt-4 w-full justify-between">
							<Link to="/changelog" onClick={() => setOpen(false)}>
								View full changelog
								<ArrowRightIcon className="size-4" aria-hidden="true" />
							</Link>
						</Button>
					</section>
				)}
			</PopoverContent>
		</Popover>
	);
}
