import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ArrowRightIcon, Undo2Icon } from 'lucide-react';

const getLabelForProperty = (key?: string): string => {
	if (!key) return 'property';
	const propertyLabels: Record<string, string> = {
		radius: 'border radius',
		spacing: 'spacing',
		'letter-spacing': 'letter spacing',
		'font-sans': 'sans font',
		'font-serif': 'serif font',
		'font-mono': 'monospace font',
		'shadow-color': 'shadow color',
		'shadow-opacity': 'shadow opacity',
		'shadow-blur': 'shadow blur',
		'shadow-spread': 'shadow spread',
		'shadow-offset-x': 'shadow X offset',
		'shadow-offset-y': 'shadow Y offset',
		'shadow-2xs': 'shadow 2xs',
		'shadow-xs': 'shadow xs',
		'shadow-sm': 'shadow small',
		shadow: 'shadow',
		'shadow-md': 'shadow medium',
		'shadow-lg': 'shadow large',
		'shadow-xl': 'shadow xl',
		'shadow-2xl': 'shadow 2xl',
	};
	return propertyLabels[key] || key.replace('-', ' ');
};

export function UnsavedHistory() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	const historyList = themeStorageService
		.history()
		.filter((h) => h.values && h.action !== 'APPLY')
		.reverse();
	function onRevert(history: ThemeHistory): void {
		themeStorageService.restore(history);
	}
	function getTheme(themeId?: string): ThemePreset | undefined {
		return themeStorageService.themePresets().find((t) => t.id === themeId);
	}
	return (
		<div>
			{historyList.length > 0 ? (
				<>
					<Badge className="rounded-full">Unsaved changes</Badge>
					{historyList.map((history, index) => (
						<div key={history.timestamp} className="grid grid-cols-[auto_1fr]">
							<div className="flex w-[42px] flex-col items-center">
								<div className="bg-border relative mx-auto h-full w-px">
									<div className="bg-border absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full" />
								</div>
							</div>
							<div className="hover:bg-muted/50 flex items-center justify-between gap-2 rounded-md p-2 pb-3">
								<div className="grid items-center gap-1">
									{history.action === 'APPLY' ? (
										<>
											<div className="flex items-center gap-2">
												<p className="text-muted-foreground text-xs">
													{/* TODO pipe historyDate */ historyDatePipe(history.timestamp)}
												</p>
											</div>
											<p className="text-sm">Select new preset</p>
											<div className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
												<sim-theme-color-preview
													preset={getTheme($safeNavigationMigration(history.values?.oldValue))}
												/>
												<ArrowRightIcon className="size-4" />
												<sim-theme-color-preview
													preset={getTheme($safeNavigationMigration(history.values?.newValue))}
												/>
											</div>
										</>
									) : history.action === 'SAVE_THEME' ? (
										<>
											<div className="flex items-center gap-2">
												<p className="text-muted-foreground text-xs">
													{/* TODO pipe historyDate */ historyDatePipe(history.timestamp)}
												</p>
											</div>
											<p className="text-sm">Save new theme preset:</p>
											<div className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
												<sim-theme-color-preview preset={getTheme(history.preset.id)} />
											</div>
										</>
									) : history.action === 'CHANGE_PROPERTY' ? (
										<>
											<div className="flex items-center gap-2">
												<p className="text-muted-foreground text-xs">
													{/* TODO pipe historyDate */ historyDatePipe(history.timestamp)}
												</p>
											</div>
											<p className="text-sm">
												Change{' '}
												<span className="font-bold">
													{getLabelForProperty($safeNavigationMigration(history.values?.targetKey))}
												</span>
											</p>
											<div className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
												<span className="text-foreground text-left text-sm font-medium">
													{history.values?.oldValue}
												</span>
												<ArrowRightIcon className="size-4" />
												<span className="text-foreground text-left text-sm font-medium">
													{history.values?.newValue}
												</span>
											</div>
										</>
									) : (
										<>
											<div className="flex items-center gap-2">
												<p className="text-muted-foreground text-xs">
													{/* TODO pipe historyDate */ historyDatePipe(history.timestamp)}
												</p>
												<Badge className="rounded-full" variant="outline">
													{history.values?.colorScheme === 'light' ? <>Light</> : null}
													{history.values?.colorScheme === 'dark' ? <>Dark</> : null}
												</Badge>
											</div>
											<p className="text-sm">
												Change{' '}
												<span className="font-bold">
													{getLabelForColor($safeNavigationMigration(history.values?.targetKey))}
												</span>{' '}
												color
											</p>
											<div className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
												<sim-color-badge color={history.values?.oldValue ?? ''} />
												<ArrowRightIcon className="size-4" />
												<sim-color-badge color={history.values?.newValue ?? ''} />
											</div>
										</>
									)}
								</div>
								{index !== 0 ? (
									<Tooltip>
										<TooltipTrigger asChild>
											<Button size="icon" variant="outline" onClick={() => onRevert(history)}>
												<Undo2Icon className="size-4" />
											</Button>
										</TooltipTrigger>
										<TooltipContent>
											<span className="flex items-center">Revert to this version</span>
										</TooltipContent>
									</Tooltip>
								) : null}
							</div>
						</div>
					))}
				</>
			) : null}
		</div>
	);
}
