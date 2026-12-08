import { cn } from '@/lib/utils';
import { ChevronRight, Ellipsis } from 'lucide-react';
import { Slot } from 'radix-ui';
import * as React from 'react';

export function Breadcrumb({ 'aria-label': ariaLabel = 'breadcrumb', ...props }: React.ComponentProps<'nav'>) {
	return <nav aria-label={ariaLabel} data-slot="breadcrumb" {...props} />;
}

export function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
	return (
		<ol
			data-slot="breadcrumb-list"
			className={cn(
				'text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm wrap-break-word sm:gap-2.5',
				className,
			)}
			{...props}
		/>
	);
}

export function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
	return <li data-slot="breadcrumb-item" className={cn('inline-flex items-center gap-1.5', className)} {...props} />;
}

export function BreadcrumbLink({ asChild, className, ...props }: React.ComponentProps<'a'> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : 'a';
	return (
		<Comp data-slot="breadcrumb-link" className={cn('hover:text-foreground transition-colors', className)} {...props} />
	);
}

export function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			data-slot="breadcrumb-page"
			role="link"
			aria-disabled="true"
			aria-current="page"
			className={cn('text-foreground font-normal', className)}
			{...props}
		/>
	);
}

export function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<'li'>) {
	return (
		<li
			data-slot="breadcrumb-separator"
			role="presentation"
			aria-hidden="true"
			className={cn('[&>svg]:flex [&>svg]:text-[length:--spacing(3.5)]', className)}
			{...props}>
			{children ?? <ChevronRight />}
		</li>
	);
}

export function BreadcrumbEllipsis({
	className,
	srOnlyText = 'More',
	...props
}: React.ComponentProps<'span'> & { srOnlyText?: string }) {
	return (
		<span
			data-slot="breadcrumb-ellipsis"
			role="presentation"
			className={cn('flex size-5 items-center justify-center [&>svg]:text-[length:--spacing(4)]', className)}
			{...props}>
			<Ellipsis />
			<span className="sr-only">{srOnlyText}</span>
		</span>
	);
}
