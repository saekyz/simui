import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckIcon, CopyIcon, SquarePenIcon } from 'lucide-react';
import { useState } from 'react';

export function ColorCard({
	color,
	name,
	colorKey,
}: {
	color?: string;
	name?: string;
	colorKey?: keyof ThemeStyleProps;
}) {
	// TODO inject: private readonly clipboard = inject(Clipboard);
	// TODO inject: private readonly colorEditService = inject(ColorEditService);
	// TODO inject: private readonly themeStorage = inject(ThemeStorageService);
	const [copied, setCopied] = useState<boolean>(false);
	const colorType = themeStorage.colorType();
	function onSelect(): void {
		setCopied(true);
		clipboard.copy(color ?? '');
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	function onEditColor(): void {
		const key = colorKey;
		if (key) {
			colorEditService.requestEditColor(key);
		}
	}
	return (
		<div>
			<article className="border-border bg-card text-card-foreground overflow-hidden rounded-xl border shadow-sm">
				<button
					className="focus-visible:ring-ring relative block h-24 w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset"
					type="button"
					aria-label={'Edit ' + name}
					onClick={() => onEditColor()}
					style={{ backgroundColor: color }}
				/>
				<div className="border-border border-t px-3 py-2.5">
					<p className="text-sm font-medium">{name}</p>
					<p className="text-muted-foreground text-xs">Standalone interface token</p>
				</div>
				<div className="border-border flex min-w-0 items-start justify-center gap-2 border-t p-3">
					<p className="text-muted-foreground min-w-0 flex-1 truncate text-xs">
						{/* TODO pipe colorFormatter */ colorFormatterPipe(color, colorType)}
					</p>
					<div className="flex shrink-0 items-center">
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									variant="ghost"
									size="icon-xs"
									disabled={copied}
									aria-label={'Copy ' + name}
									onClick={() => onSelect()}>
									<CopyIcon
										className={cn('size-3 transition-all motion-reduce:transition-none', {
											'scale-95 opacity-0': copied,
											'scale-100 opacity-100': !copied,
										})}
									/>
									<CheckIcon
										className={cn('absolute size-3 text-emerald-500 transition-all motion-reduce:transition-none', {
											'scale-95 opacity-0': !copied,
											'scale-100 opacity-100': copied,
										})}
									/>
								</Button>
							</TooltipTrigger>
							<TooltipContent>
								<span className="flex items-center">Copy color</span>
							</TooltipContent>
						</Tooltip>
						<Button variant="ghost" size="icon-xs" aria-label={'Edit ' + name} onClick={() => onEditColor()}>
							<SquarePenIcon className="size-3" />
						</Button>
					</div>
				</div>
			</article>
		</div>
	);
}
