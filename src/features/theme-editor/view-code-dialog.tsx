import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { CodePreview } from '@/features/component-showcase/shared/code-preview';
import { ColorTypeSelector } from '@/features/theme-editor/color-type-selector';
import { ResizableSheetHandle } from '@/shared/components/resizable-sheet-handle';
import { colorService } from '@core/services/color.service';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemePreset, ThemeStyleProps } from '@shared/types/theme';
import { getShadowMap } from '@shared/utils/shadow.utils';
import { BracesIcon } from 'lucide-react';

export function ThemeCodeSheet({ preset }: { preset?: ThemePreset }) {
	const themeStorage = useThemeStorageStore();
	const _colorService = colorService;
	const cssCode = (() => {
		if (!preset) return '';
		const formatStyles = (styles: ThemeStyleProps) => {
			return Object.entries(styles as unknown as Record<string, string>)
				.map(([key, value]) => {
					// Only convert colors, not other CSS properties like spacing, shadow, radius, etc.
					const isColorProperty = !key.includes('radius') && !key.includes('shadow') && !key.includes('spacing');
					const formattedValue = isColorProperty ? _colorService.convertColor(value, themeStorage.colorType) : value;
					return `\t--${key}: ${formattedValue};`;
				})
				.join('\n');
		};
		const formatShadowStyles = (styles: Partial<ThemeStyleProps>) => {
			const shadowMap = getShadowMap(styles);
			return Object.entries(shadowMap)
				.map(([key, value]) => `\t--${key}: ${value};`)
				.join('\n');
		};
		const lightStyles = preset.styles.light ? formatStyles(preset.styles.light) : '';
		const lightShadow = formatShadowStyles(getShadowMap(preset.styles.light));
		const darkStyles = preset.styles.dark ? formatStyles(preset.styles.dark) : '';
		const darkShadow = formatShadowStyles(getShadowMap(preset.styles.dark));
		return `:root {
	color-scheme: light;

${lightStyles}
${lightShadow}
}

:root.dark {
	color-scheme: dark;

${darkStyles}
${darkShadow}
}

@theme inline {
	--shadow-2xs: var(--shadow-2xs);
	--shadow-xs: var(--shadow-xs);
	--shadow-sm: var(--shadow-sm);
	--shadow: var(--shadow);
	--shadow-md: var(--shadow-md);
	--shadow-lg: var(--shadow-lg);
	--shadow-xl: var(--shadow-xl);
	--shadow-2xl: var(--shadow-2xl);
}
`;
	})();
	return (
		<>
			<Sheet>
				<SheetTrigger asChild>
					<Button size="sm" variant="ghost">
						<BracesIcon className="size-4" /> View codes
					</Button>
				</SheetTrigger>
				<SheetContent
					className="flex max-h-dvh min-h-0 flex-col overflow-visible data-[side=right]:w-[calc(100%-(--spacing(12)))] data-[side=right]:max-w-sm data-[side=right]:sm:max-w-3xl"
					side="right">
					<ResizableSheetHandle />
					<SheetHeader className="flex-row items-center justify-between pr-15">
						<SheetTitle>Theme CSS code</SheetTitle>
						<ColorTypeSelector />
					</SheetHeader>
					<div className="spartan-scroll mb-4 flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-4">
						<CodePreview language="css" code={cssCode} />
					</div>
				</SheetContent>
			</Sheet>
		</>
	);
}
