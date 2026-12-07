import { cn } from '@/lib/utils';
import * as React from 'react';

export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="skeleton"
			className={cn('bg-muted block rounded-md motion-safe:animate-pulse', className)}
			{...props}
		/>
	);
}
