import { cn } from '@/lib/utils';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import * as React from 'react';

export function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
	return (
		<RadioGroupPrimitive.Root
			data-slot="radio-group"
			className={cn('aria-invalid:text-destructive grid gap-3', className)}
			{...props}
		/>
	);
}

/**
 * Radio item. Renders the default indicator unless `children` are provided.
 * The item is the `group`, so custom indicators can use `group-data-[state=checked]:`,
 * `group-data-disabled:` and `group-focus-visible:`.
 */
export function RadioGroupItem({
	className,
	children,
	indicator = true,
	...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
	/** Render the default circle when no children are given. Pass `false` for a visually empty item. */
	indicator?: boolean;
}) {
	return (
		<RadioGroupPrimitive.Item
			data-slot="radio-group-item"
			className={cn(
				'group relative flex items-center gap-x-3 outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
				className,
			)}
			{...props}>
			{children ?? (indicator ? <RadioIndicator /> : null)}
		</RadioGroupPrimitive.Item>
	);
}

export function RadioIndicator({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			data-slot="radio-group-indicator"
			className={cn(
				'border-input text-primary group-focus-visible:border-ring group-focus-visible:ring-ring/50 dark:bg-input/30 group-data-[state=checked]:border-primary relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border shadow-xs transition-[color,box-shadow] outline-none group-focus-visible:ring-[3px]',
				className,
			)}
			{...props}>
			<span className="group-data-[state=checked]:bg-primary size-2 rounded-full bg-transparent" />
		</span>
	);
}
