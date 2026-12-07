import type { ColorType } from '@shared/types';
import { converter, formatHsl, formatRgb } from 'culori';
import { format, isToday, isYesterday } from 'date-fns';

const formatNumber = (num?: number) => {
	if (!num) {
		return '0';
	}
	return num % 1 === 0 ? num : num.toFixed(4);
};

/** Formats a CSS color as hex/hsl/rgb/oklch for display. */
export function formatColorValue(color: string | null | undefined, colorType: ColorType): string | null | undefined {
	if (!color) {
		return color;
	}
	switch (colorType) {
		case 'hsl':
			return formatHsl(converter('hsl')(color));
		case 'rgb':
			return formatRgb(converter('rgb')(color));
		case 'oklch': {
			const oklch = converter('oklch')(color);
			return oklch ? `oklch(${formatNumber(oklch.l)} ${formatNumber(oklch.c)} ${formatNumber(oklch.h)})` : color;
		}
		default:
			return color;
	}
}

/** "Today 10:30", "Yesterday 10:30" or "10:30 01/02/2025". */
export function formatHistoryDate(value: string | Date | number): string {
	const date = new Date(value);
	if (isToday(date)) {
		return `Today ${format(date, 'HH:mm')}`;
	}
	if (isYesterday(date)) {
		return `Yesterday ${format(date, 'HH:mm')}`;
	}
	return format(date, 'HH:mm dd/MM/yyyy');
}
