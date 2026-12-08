import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge class names, resolving Tailwind conflicts with later classes winning.
 *
 * A class repeated verbatim by a later argument is dropped, matching how SimUI's original
 * Spartan Helm primitives merged user classes: `cn('text-sm leading-none', 'text-sm')` keeps
 * `leading-none` instead of letting the repeated `text-sm` reset the line height.
 */
export function cn(...inputs: ClassValue[]) {
	const seen = new Set<string>();
	const tokens = clsx(inputs)
		.split(/\s+/)
		.filter((token) => token && !seen.has(token) && seen.add(token));
	return twMerge(tokens.join(' '));
}
