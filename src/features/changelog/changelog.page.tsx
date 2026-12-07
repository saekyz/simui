import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useRegistryVersion } from '@core/services/registry-version.store';
import type {
	RegistryChangelogEntry,
	RegistryChangelogEntryType,
	RegistryRelease,
	RegistryReleaseComparison,
} from '@shared/types/registry-manifest';
import { ArrowLeftIcon, CalendarDaysIcon } from 'lucide-react';
import { Link } from 'react-router';

interface ChangelogDateGroup {
	date: string;
	label: string;
	registryVersions: string[];
	entries: RegistryChangelogEntry[];
	categories: Array<{
		type: RegistryChangelogEntryType;
		entries: RegistryChangelogEntry[];
	}>;
	registryChanges: Array<{
		release: RegistryRelease;
		comparison: RegistryReleaseComparison | null;
	}>;
}

export function ChangelogPage() {
	const registry = useRegistryVersion();
	const changelogGroups: ChangelogDateGroup[] = (() => {
		const manifest = registry.manifest;
		const groups = new Map<string, Pick<ChangelogDateGroup, 'entries' | 'registryChanges'>>();
		const groupFor = (date: string): Pick<ChangelogDateGroup, 'entries' | 'registryChanges'> => {
			const group = groups.get(date) ?? { entries: [], registryChanges: [] };
			groups.set(date, group);
			return group;
		};
		for (const entry of manifest?.changelog ?? []) {
			groupFor(entry.date).entries.push(entry);
		}
		for (const release of manifest?.releases ?? []) {
			groupFor(release.publishedAt).registryChanges.push({
				release,
				comparison: manifest?.comparisons.find((comparison) => comparison.toVersion === release.version) ?? null,
			});
		}
		return [...groups]
			.sort(([left], [right]) => right.localeCompare(left))
			.map(([date, group]) => ({
				date,
				label: new Intl.DateTimeFormat('en-US', {
					month: 'long',
					day: 'numeric',
					year: 'numeric',
					timeZone: 'UTC',
				}).format(new Date(`${date}T00:00:00.000Z`)),
				registryVersions: [
					...new Set([
						...group.entries.map((entry) => entry.registryVersion),
						...group.registryChanges.map((change) => change.release.version),
					]),
				],
				categories: [...new Set(group.entries.map((entry) => entry.type))].map((type) => ({
					type,
					entries: group.entries.filter((entry) => entry.type === type),
				})),
				...group,
			}));
	})();
	return (
		<div className="flex flex-1">
			<main className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
				<header className="flex flex-col gap-6 border-b pb-10 sm:flex-row sm:items-end sm:justify-between">
					<div className="max-w-3xl space-y-4">
						<Badge className="gap-1.5" variant="outline">
							<CalendarDaysIcon className="size-3" aria-hidden="true" /> Product updates
						</Badge>
						<div className="space-y-3">
							<h1 className="text-3xl font-bold tracking-tight sm:text-5xl">SimUI changelog</h1>
							<p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
								Follow SimUI improvements by date. Every update includes the Radix UI version it supports.
							</p>
						</div>
					</div>
					<Button className="w-fit gap-2" variant="outline" asChild>
						<Link to="/components">
							<ArrowLeftIcon className="size-4" aria-hidden="true" /> Browse components
						</Link>
					</Button>
				</header>
				{registry.isLoading ? (
					<div className="py-16 text-center">
						<p className="text-muted-foreground">Loading changelog…</p>
					</div>
				) : registry.hasError ? (
					<div className="my-12 py-10 text-center">
						<h2 className="text-lg font-semibold">Changelog is unavailable</h2>
						<p className="text-muted-foreground mt-2 text-sm">Please refresh the page and try again.</p>
					</div>
				) : (
					<section aria-labelledby="product-updates-title">
						<div className="py-5">
							<h2 className="text-xl font-semibold" id="product-updates-title">
								What changed in SimUI
							</h2>
							<p className="text-muted-foreground mt-1 text-sm">
								Notable features, improvements, and fixes—independent of Radix UI release dates.
							</p>
						</div>
						<div className="divide-y">
							{changelogGroups.map((group, index) => (
								<section
									key={group.date}
									className="grid gap-5 py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
									aria-labelledby={'changelog-date-' + group.date}>
									<header>
										<h3 className="font-semibold" id={'changelog-date-' + group.date}>
											{group.label}
										</h3>
										<div className="mt-3 flex flex-wrap gap-1.5">
											{group.registryVersions.map((version, index) => (
												<Badge
													key={version}
													variant={version === registry.selectedVersion ? 'secondary' : 'outline'}>
													Radix UI v{version}
												</Badge>
											))}
										</div>
									</header>
									<Card className="gap-0 overflow-hidden py-0 shadow-sm">
										{group.categories.map((category, index) => (
											<section
												key={category.type}
												className={cn(
													'grid gap-3 p-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5 sm:p-6',
													(index !== group.categories.length - 1 || group.registryChanges.length > 0) && 'border-b',
												)}
												aria-label={category.type + ' changes'}>
												<div>
													<Badge className="capitalize" variant="outline">
														{category.type}
													</Badge>
												</div>
												<ul className="space-y-3">
													{category.entries.map((entry, index) => (
														<li key={entry.id} className="space-x-1 text-sm leading-relaxed">
															<span className="font-medium">{entry.title}:</span>
															<span className="text-muted-foreground">{entry.description}</span>
														</li>
													))}
												</ul>
											</section>
										))}
										{group.registryChanges.map((change, index) => (
											<article
												key={change.release.version}
												className={cn(
													'bg-muted/20 p-5 sm:p-6',
													index !== group.registryChanges.length - 1 && 'border-b',
												)}>
												<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
													<div>
														<h4 className="font-semibold sm:text-lg">
															{change.comparison ? 'Component source changes' : 'Registry compatibility baseline'}
														</h4>
														<p className="text-muted-foreground mt-1 text-sm">
															{change.comparison ? (
																<>Automatic comparison with Radix UI v{change.comparison.fromVersion}.</>
															) : (
																<>First supported component-source snapshot.</>
															)}
														</p>
													</div>
													<div className="flex shrink-0 flex-wrap gap-2">
														<Badge variant="outline">Registry</Badge>
													</div>
												</div>
												{(() => {
													const comparison = change.comparison;
													return comparison ? (
														<>
															<dl className="mt-5 grid overflow-hidden rounded-lg border text-sm sm:grid-cols-3">
																<div className="flex items-center justify-between gap-3 p-3 sm:border-r">
																	<dt className="text-muted-foreground">Added</dt>
																	<dd className="font-semibold">{comparison.added.length}</dd>
																</div>
																<div className="flex items-center justify-between gap-3 border-t p-3 sm:border-t-0 sm:border-r">
																	<dt className="text-muted-foreground">Updated</dt>
																	<dd className="font-semibold">{comparison.updated.length}</dd>
																</div>
																<div className="flex items-center justify-between gap-3 border-t p-3 sm:border-t-0">
																	<dt className="text-muted-foreground">Removed</dt>
																	<dd className="font-semibold">{comparison.removed.length}</dd>
																</div>
															</dl>
															<div className="mt-5 grid gap-5 lg:grid-cols-3">
																<section aria-label="Added components">
																	<h5 className="mb-2 text-sm font-medium">Added components</h5>
																	{comparison.added.length ? (
																		<ul className="space-y-1.5">
																			{comparison.added.map((componentId, index) => (
																				<li key={componentId} className="text-sm">
																					<code>{componentId}</code>
																				</li>
																			))}
																		</ul>
																	) : (
																		<p className="text-muted-foreground text-sm">None</p>
																	)}
																</section>
																<section aria-label="Updated components">
																	<h5 className="mb-2 text-sm font-medium">Updated components</h5>
																	{comparison.updated.length ? (
																		<ul className="space-y-1.5">
																			{comparison.updated.map((componentId, index) => (
																				<li key={componentId} className="text-sm">
																					<code>{componentId}</code>
																				</li>
																			))}
																		</ul>
																	) : (
																		<p className="text-muted-foreground text-sm">None</p>
																	)}
																</section>
																<section aria-label="Removed components">
																	<h5 className="mb-2 text-sm font-medium">Removed components</h5>
																	{comparison.removed.length ? (
																		<ul className="space-y-1.5">
																			{comparison.removed.map((componentId, index) => (
																				<li key={componentId} className="text-sm">
																					<code>{componentId}</code>
																				</li>
																			))}
																		</ul>
																	) : (
																		<p className="text-muted-foreground text-sm">None</p>
																	)}
																</section>
															</div>
														</>
													) : null;
												})()}
											</article>
										))}
									</Card>
								</section>
							))}
						</div>
					</section>
				)}
			</main>
		</div>
	);
}
