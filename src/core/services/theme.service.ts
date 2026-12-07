import type { ColorScheme, ThemePreset, ThemeStyleProps } from '@shared/types';
import { applyShadowVariablesToElement } from '@shared/utils/shadow.utils';

const root = () => (typeof document === 'undefined' ? null : document.documentElement);

/** Applies appearance and theme tokens to the document root. */
export const themeService = {
	setAppearance(appearance: ColorScheme): void {
		root()?.classList.toggle('dark', appearance === 'dark');
	},

	applyTheme(theme: ThemePreset, appearance: ColorScheme): void {
		const el = root();
		if (!el || !theme || !appearance) return;
		const styles = theme.styles[appearance];
		for (const [key, value] of Object.entries(styles)) {
			el.style.setProperty(`--${key}`, value as string);
		}
		applyShadowVariablesToElement(el, styles);
	},

	applyRadius(radius: string): void {
		root()?.style.setProperty('--radius', radius);
	},

	applySpacing(spacing: string): void {
		root()?.style.setProperty('--spacing', spacing);
	},

	applyShadow(key: string, value: string): void {
		root()?.style.setProperty(`--${key}`, value);
	},

	applyShadowVariables(styles: Partial<ThemeStyleProps>): void {
		const el = root();
		if (el) applyShadowVariablesToElement(el, styles);
	},
};
