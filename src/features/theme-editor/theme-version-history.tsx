import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Spinner } from '@/components/ui/spinner';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useResource } from '@/hooks/use-resource';
import { cn } from '@/lib/utils';
import { isFreeUser } from '@core/models/user-role';
import { useAuthStore } from '@core/services/auth.store';
import { themeHttpService } from '@core/services/theme-http.service';
import type { ThemeChange, ThemePreset, ThemeVersionHistoryEntry } from '@shared/types/theme';
import { formatHistoryDate } from '@shared/utils/formatters';
import { HistoryIcon, Undo2Icon, ZapIcon } from 'lucide-react';
import { Link } from 'react-router';

export function ThemeVersionHistory({ currentTheme }: { currentTheme: ThemePreset }) {
	const authService = useAuthStore();
	const themeHistory = useResource(
		currentTheme?.id,
		(themeId) => (themeId ? themeHttpService.getThemeHistory(themeId) : Promise.resolve([])),
		[] as ThemeVersionHistoryEntry[],
	);
	const isFreePlan = isFreeUser(authService.user);
	const loading = themeHistory.status === 'loading';
	const historyEntries = themeHistory.value;
	function selectHistoryEntry(entry: ThemeVersionHistoryEntry): void {
		// TODO: Implement preview or restore functionality
		console.log('Selected history entry:', entry);
		// You might want to emit an event or call a service method here
		// For example: this.themeService.previewThemeVersion(entry);
	}
	function groupChangesByMode(
		changes: ThemeChange[],
	): Array<{ mode: string; label: string; isColorGroup: boolean; changes: ThemeChange[] }> {
		const lightColors: ThemeChange[] = [];
		const darkColors: ThemeChange[] = [];
		const nonColors: ThemeChange[] = [];
		for (const change of changes) {
			const isColor = isColorValue(change.oldValue) || isColorValue(change.newValue);
			if (isColor) {
				if (change.colorScheme === 'light') {
					lightColors.push(change);
				} else {
					darkColors.push(change);
				}
			} else {
				nonColors.push(change);
			}
		}
		const groups: Array<{
			mode: string;
			label: string;
			isColorGroup: boolean;
			changes: ThemeChange[];
		}> = [];
		if (lightColors.length > 0) {
			groups.push({ mode: 'light', label: 'Light Mode', isColorGroup: true, changes: lightColors });
		}
		if (darkColors.length > 0) {
			groups.push({ mode: 'dark', label: 'Dark Mode', isColorGroup: true, changes: darkColors });
		}
		if (nonColors.length > 0) {
			groups.push({ mode: 'other', label: 'Other Settings', isColorGroup: false, changes: nonColors });
		}
		return groups;
	}
	function isColorValue(value?: string): boolean {
		if (!value) return false;
		return value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl') || value.startsWith('oklch');
	}
	return (
		<>
			{isFreePlan ? (
				<div className="border-border bg-muted/30 mb-4 flex items-start gap-2 rounded-md border p-3 text-sm">
					<ZapIcon className="mt-0.5 size-4 shrink-0 text-yellow-500" />
					<p className="text-muted-foreground">
						Free plan: showing history from the last 3 days.{' '}
						<Link className="text-foreground underline" to="/pricing">
							Upgrade to Pro
						</Link>{' '}
						for full history.
					</p>
				</div>
			) : null}
			{loading ? (
				<div className="flex items-center justify-center py-8">
					<Spinner />
				</div>
			) : historyEntries.length === 0 ? (
				<Empty>
					<EmptyMedia>
						<HistoryIcon className="size-12" />
					</EmptyMedia>
					<EmptyTitle>No History Available</EmptyTitle>
					<EmptyDescription>This theme doesn't have any saved versions yet.</EmptyDescription>
				</Empty>
			) : (
				<>
					{historyEntries.map((entry, index) => (
						<div key={entry.id} className="grid grid-cols-[auto_1fr_auto] gap-1">
							<div className="flex w-[42px] flex-col items-center">
								<Badge className="rounded-full">v{entry.version}</Badge>
								<div className="bg-border mx-auto h-full w-px" />
							</div>
							<div
								className={cn(
									'relative flex flex-1 space-y-2 overflow-hidden rounded-md px-2 pt-1 pb-6',
									!entry.isBlurred && 'cursor-pointer',
								)}>
								<div className="flex flex-1 flex-col">
									<div className="flex flex-col items-start">
										<p className="text-muted-foreground text-xs">{formatHistoryDate(entry.createdAt)}</p>
										<p className="text-md font-normal">{entry.changeNote}</p>
									</div>
									{entry.changeDetail && entry.changeDetail.length > 0 ? (
										<div className="mt-2 space-y-2">
											{groupChangesByMode(entry.changeDetail).map((modeGroup, index) => (
												<div key={modeGroup.mode} className="space-y-1">
													<p className="text-muted-foreground text-xs font-medium">
														{modeGroup.label} ({modeGroup.changes.length} changes)
													</p>
													<div className="space-y-1">
														{modeGroup.changes.map((change, index) => (
															<div key={change.property} className="flex items-center gap-2 text-xs">
																<span className="text-muted-foreground">{change.label}:</span>
																{modeGroup.isColorGroup ? (
																	<div className="flex items-center gap-1">
																		<div
																			className="border-border h-3 w-3 rounded border"
																			style={{ backgroundColor: change.oldValue }}
																		/>
																		<span className="text-muted-foreground font-mono text-[10px]">
																			{change.oldValue}
																		</span>
																		<span className="text-muted-foreground">→</span>
																		<div
																			className="border-border h-3 w-3 rounded border"
																			style={{ backgroundColor: change.newValue }}
																		/>
																		<span className="text-muted-foreground font-mono text-[10px]">
																			{change.newValue}
																		</span>
																	</div>
																) : (
																	<div className="text-muted-foreground flex items-center gap-1">
																		<span className="max-w-[100px] truncate">{change.oldValue}</span>
																		<span>→</span>
																		<span className="max-w-[100px] truncate">{change.newValue}</span>
																	</div>
																)}
															</div>
														))}
													</div>
												</div>
											))}
										</div>
									) : null}
								</div>
								<Tooltip>
									<TooltipTrigger asChild>
										<Button className="hidden" size="icon" variant="outline" onClick={() => selectHistoryEntry(entry)}>
											<Undo2Icon className="size-4" />
										</Button>
									</TooltipTrigger>
									<TooltipContent>Revert to this version</TooltipContent>
								</Tooltip>
								{entry.isBlurred ? (
									<div className="bg-background/60 absolute inset-0 z-10 flex items-center justify-center rounded-md backdrop-blur-xs" />
								) : null}
							</div>
						</div>
					))}
				</>
			)}
		</>
	);
}
