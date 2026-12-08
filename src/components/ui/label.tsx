import { clsx } from 'clsx';
import { Label as LabelPrimitive } from 'radix-ui';
import * as React from 'react';
import { twMerge } from 'tailwind-merge';

export const labelClass =
	'gap-2 text-sm leading-none font-medium group-data-disabled:opacity-50 peer-disabled:opacity-50 flex items-center select-none group-data-disabled:pointer-events-none peer-disabled:cursor-not-allowed';

/**
 * Plain `twMerge`, unlike `cn()`: Helm's label merged user classes this way, so a user `text-sm`
 * also resets the base `leading-none` (labels wrapping an input get a 20px line height).
 */
export function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
	return <LabelPrimitive.Root data-slot="label" className={twMerge(clsx(labelClass, className))} {...props} />;
}
