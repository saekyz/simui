import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import * as React from 'react';

export function NativeSelect({
	className,
	selectClassName,
	iconClassName,
	size = 'default',
	...props
}: Omit<React.ComponentProps<'select'>, 'size'> & {
	size?: 'sm' | 'default';
	selectClassName?: string;
	iconClassName?: string;
}) {
	return (
		<div
			data-slot="native-select-wrapper"
			data-size={size}
			className={cn('group/native-select relative w-fit has-[select:disabled]:opacity-50', className)}>
			<select
				data-slot="native-select"
				data-size={size}
				className={cn(
					'border-input placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 dark:hover:bg-input/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 h-9 w-full min-w-0 appearance-none rounded-md border bg-transparent py-1 ps-2.5 pe-8 text-sm shadow-xs transition-[color,box-shadow] outline-none select-none focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:ring-3 data-[size=sm]:h-8',
					selectClassName,
				)}
				{...props}
			/>
			<ChevronDown
				aria-hidden="true"
				data-slot="native-select-icon"
				className={cn(
					'text-muted-foreground pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-[length:--spacing(4)] select-none',
					iconClassName,
				)}
			/>
		</div>
	);
}

export function NativeSelectOption({ className, ...props }: React.ComponentProps<'option'>) {
	return (
		<option data-slot="native-select-option" className={cn('bg-[Canvas] text-[CanvasText]', className)} {...props} />
	);
}

export function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<'optgroup'>) {
	return (
		<optgroup
			data-slot="native-select-optgroup"
			className={cn('bg-[Canvas] text-[CanvasText]', className)}
			{...props}
		/>
	);
}
