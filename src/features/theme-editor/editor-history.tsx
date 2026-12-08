import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ColorTypeSelector } from '@/features/theme-editor/color-type-selector';
import { ThemeVersionHistory } from '@/features/theme-editor/theme-version-history';
import { UnsavedHistory } from '@/features/theme-editor/unsaved-history';
import { useAppearanceStore } from '@core/services/appearance.store';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemeHistory, ThemePreset } from '@shared/types/theme';
import { ClipboardClockIcon } from 'lucide-react';

const _getLabelForProperty = (key?: string): string => {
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

export function EditorHistory() {
	const themeStorageService = useThemeStorageStore();
	const appearanceService = useAppearanceStore();
	const currentTheme = themeStorageService.currentTheme;
	const _appearance = appearanceService.appearance;
	const _historyList = [...themeStorageService.history].filter((h) => h.values && h.action !== 'APPLY').reverse();
	const canShowHistory = (() => {
		const theme = currentTheme;
		return theme?.source !== 'BUILT_IN';
	})();
	function _onRevert(history: ThemeHistory): void {
		themeStorageService.restore(history);
	}
	function _getTheme(themeId?: string): ThemePreset | undefined {
		return themeStorageService.themePresets.find((t) => t.id === themeId);
	}
	return (
		<>
			<Sheet>
				<SheetTrigger asChild>
					<Button size="sm" variant="ghost" disabled={!canShowHistory}>
						<ClipboardClockIcon className="size-4" /> History
					</Button>
				</SheetTrigger>
				<SheetContent
					className="data-[side=right]:w-[calc(100%-(--spacing(12)))] data-[side=right]:max-w-sm data-[side=right]:sm:max-w-3xl"
					side="right">
					<SheetHeader className="flex-row items-center justify-between">
						<SheetTitle>Change History</SheetTitle>
						<div className="pr-8">
							<ColorTypeSelector />
						</div>
					</SheetHeader>
					<div className="flex flex-1 flex-col overflow-y-auto px-4 pb-4">
						<UnsavedHistory />
						{canShowHistory ? <ThemeVersionHistory currentTheme={currentTheme} /> : null}
					</div>
				</SheetContent>
			</Sheet>
		</>
	);
}
