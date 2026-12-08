import { cn } from '@/lib/utils';
import { Progress as ProgressPrimitive } from 'radix-ui';
import * as React from 'react';

export function Progress({
	className,
	indicatorClassName,
	value,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { indicatorClassName?: string }) {
	const indeterminate = value === null || value === undefined;
	return (
		<ProgressPrimitive.Root
			data-slot="progress"
			value={value}
			className={cn('bg-muted relative inline-flex h-1.5 w-full overflow-hidden rounded-full', className)}
			{...props}>
			<ProgressPrimitive.Indicator
				data-slot="progress-indicator"
				className={cn(
					'bg-primary h-full w-full flex-1 transition-all',
					indeterminate && 'animate-indeterminate',
					indicatorClassName,
				)}
				style={indeterminate ? undefined : { transform: `translateX(-${100 - (value ?? 0)}%)` }}
			/>
		</ProgressPrimitive.Root>
	);
}
