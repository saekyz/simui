const TABBABLE =
	'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * `onOpenAutoFocus` handler that mirrors Angular CDK's `first-tabbable` auto focus: it moves focus
 * to the first tabbable element without selecting input text or forcing a `:focus-visible` ring,
 * both of which Radix's default focus does.
 */
export function focusFirstTabbable(event: Event): void {
	if (event.defaultPrevented) return;
	event.preventDefault();
	const container = event.currentTarget as HTMLElement | null;
	const first = Array.from(container?.querySelectorAll<HTMLElement>(TABBABLE) ?? []).find(
		(element) => element.getClientRects().length > 0,
	);
	(first ?? container)?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
}
