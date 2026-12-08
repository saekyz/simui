import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import * as React from 'react';

export function Spinner({
	className,
	icon: Icon = Loader2,
	'aria-label': ariaLabel = 'Loading',
	...props
}: React.ComponentProps<'span'> & { icon?: React.ComponentType<{ className?: string }> }) {
	return (
		<span
			data-slot="spinner"
			role="status"
			aria-label={ariaLabel}
			className={cn('inline-flex text-[length:--spacing(4)] motion-safe:animate-spin', className)}
			{...props}>
			<Icon />
		</span>
	);
}
