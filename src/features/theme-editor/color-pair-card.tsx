import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useColorEditStore } from '@core/services/color-edit.store';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemeStyleProps } from '@shared/types/theme';
import { formatColorValue } from '@shared/utils/formatters';
import { wcagContrast } from 'culori';
import { CheckIcon, CopyIcon, SquarePenIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function ColorPairCard({
	label,
	previewLabel = 'Preview',
	surfaceName,
	surfaceColor,
	surfaceKey,
	foregroundName,
	foregroundColor,
	foregroundKey,
}: {
	label: string;
	previewLabel?: string;
	surfaceName: string;
	surfaceColor: string;
	surfaceKey: keyof ThemeStyleProps;
	foregroundName: string;
	foregroundColor: string;
	foregroundKey: keyof ThemeStyleProps;
}) {
	const colorEditService = useColorEditStore();
	const themeStorage = useThemeStorageStore();
	const [copiedKey, setCopiedKey] = useState<keyof ThemeStyleProps | null>(null);
	const colorType = themeStorage.colorType;
	const contrastRatio = wcagContrast(surfaceColor, foregroundColor).toFixed(1);
	const contrastPasses = Number(contrastRatio) >= 4.5;
	const contrastGrade = (() => {
		const ratio = Number(contrastRatio);
		return ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Fail';
	})();
	const tokens = [
		{ name: surfaceName, color: surfaceColor, key: surfaceKey },
		{ name: foregroundName, color: foregroundColor, key: foregroundKey },
	];
	function copy(key: keyof ThemeStyleProps, color: string): void {
		void navigator.clipboard.writeText(color);
		setCopiedKey(key);
		setTimeout(() => setCopiedKey(null), 1500);
	}
	function edit(key: keyof ThemeStyleProps): void {
		colorEditService.requestEditColor(key);
	}
	return (
		<>
			<article className="border-border bg-card text-card-foreground overflow-hidden rounded-xl border shadow-sm">
				<button
					className="focus-visible:ring-ring relative flex h-24 w-full items-center justify-center overflow-hidden p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset"
					type="button"
					aria-label={'Edit ' + surfaceName}
					onClick={() => edit(surfaceKey)}
					style={{ backgroundColor: surfaceColor, color: foregroundColor }}>
					<span className="relative flex items-center gap-2 rounded-md border border-current/15 px-3 py-2 text-sm font-medium shadow-sm">
						<span className="text-lg font-semibold">Aa</span> {previewLabel}
					</span>
				</button>
				<div className="border-border flex items-center justify-between gap-3 border-t px-3 py-2.5">
					<div>
						<p className="text-sm font-medium">{label}</p>
						<p className="text-muted-foreground text-xs">Text and surface pair</p>
					</div>
					<span
						className={cn(
							'rounded-full border px-2 py-0.5 text-xs font-medium',
							contrastPasses
								? 'border-border bg-muted text-foreground'
								: 'border-destructive/30 bg-destructive/10 text-destructive',
						)}>
						{contrastRatio}:1 {contrastGrade}
					</span>
				</div>
				<div className="border-border grid grid-cols-2 border-t">
					{tokens.map((token, index) => (
						<div
							key={token.key}
							className={cn('min-w-0 p-3', index !== 0 && 'border-l', index !== 0 && 'border-border')}>
							<div className="flex items-start gap-2">
								<div className="min-w-0 flex-1">
									<p className="truncate text-xs font-medium">{token.name}</p>
									<p className="text-muted-foreground mt-0.5 truncate text-xs">
										{formatColorValue(token.color, colorType)}
									</p>
								</div>
								<div className="flex shrink-0 items-center">
									<Tooltip>
										<TooltipTrigger asChild>
											<Button
												variant="ghost"
												size="icon-xs"
												aria-label={'Copy ' + token.name}
												onClick={() => copy(token.key, token.color)}>
												{createElement(copiedKey === token.key ? CheckIcon : CopyIcon, { className: 'size-3' })}
											</Button>
										</TooltipTrigger>
										<TooltipContent>Copy color</TooltipContent>
									</Tooltip>
									<Button
										variant="ghost"
										size="icon-xs"
										aria-label={'Edit ' + token.name}
										onClick={() => edit(token.key)}>
										<SquarePenIcon className="size-3" />
									</Button>
								</div>
							</div>
						</div>
					))}
				</div>
			</article>
		</>
	);
}
