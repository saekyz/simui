import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';
import { Button } from './button';

export const attachmentVariants = cva(
	'bg-card text-card-foreground group/attachment focus-within:ring-ring/50 data-[state=error]:border-destructive/30 relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border shadow-xs transition-colors focus-within:ring-1 has-[>a,>button]:hover:bg-muted/50 data-[state=idle]:border-dashed',
	{
		variants: {
			size: {
				default:
					'gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2',
				sm: 'gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5',
				xs: 'gap-1.5 rounded-md text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1',
			},
			orientation: {
				horizontal: 'min-w-40 items-center',
				vertical: 'w-24 flex-col has-data-[slot=attachment-content]:w-30',
			},
		},
		defaultVariants: { size: 'default', orientation: 'horizontal' },
	},
);

export type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';

export function Attachment({
	className,
	state = 'done',
	size = 'default',
	orientation = 'horizontal',
	...props
}: React.ComponentProps<'div'> & VariantProps<typeof attachmentVariants> & { state?: AttachmentState }) {
	return (
		<div
			data-slot="attachment"
			data-state={state}
			data-size={size}
			data-orientation={orientation}
			className={cn(attachmentVariants({ size, orientation }), className)}
			{...props}
		/>
	);
}

export const attachmentMediaVariants = cva(
	"bg-muted text-foreground group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-md group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 [&_svg]:pointer-events-none [&_svg:not([class*='text-'])]:text-[length:--spacing(4)] group-data-[orientation=vertical]/attachment:[&_svg:not([class*='text-'])]:text-[length:--spacing(6)] group-data-[size=xs]/attachment:[&_svg:not([class*='text-'])]:text-[length:--spacing(3.5)]",
	{
		variants: {
			variant: {
				icon: 'bg-muted',
				image:
					'opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover',
			},
		},
		defaultVariants: { variant: 'icon' },
	},
);

export function AttachmentMedia({
	className,
	variant = 'icon',
	...props
}: React.ComponentProps<'div'> & VariantProps<typeof attachmentMediaVariants>) {
	return (
		<div
			data-slot="attachment-media"
			data-variant={variant}
			className={cn(attachmentMediaVariants({ variant }), className)}
			{...props}
		/>
	);
}

export function AttachmentContent({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="attachment-content"
			className={cn(
				'max-w-full min-w-0 flex-1 leading-normal group-data-[orientation=vertical]/attachment:px-1',
				className,
			)}
			{...props}
		/>
	);
}

export function AttachmentTitle({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			data-slot="attachment-title"
			className={cn(
				'group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer block max-w-full min-w-0 truncate text-sm font-medium',
				className,
			)}
			{...props}
		/>
	);
}

export function AttachmentDescription({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			data-slot="attachment-description"
			className={cn(
				'text-muted-foreground group-data-[state=error]/attachment:text-destructive/80 mt-0.5 block max-w-full min-w-0 truncate text-xs',
				className,
			)}
			{...props}
		/>
	);
}

export function AttachmentActions({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="attachment-actions"
			className={cn(
				'relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:gap-1',
				className,
			)}
			{...props}
		/>
	);
}

export function AttachmentAction({
	variant = 'ghost',
	size = 'icon-xs',
	type = 'button',
	...props
}: React.ComponentProps<typeof Button>) {
	return <Button data-slot="attachment-action" variant={variant} size={size} type={type} {...props} />;
}

export function AttachmentTrigger({
	className,
	asChild,
	...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : 'button';
	return (
		<Comp
			data-slot="attachment-trigger"
			type={asChild ? undefined : (props.type ?? 'button')}
			className={cn('absolute inset-0 z-10 outline-none', className)}
			{...props}
		/>
	);
}

export function AttachmentGroup({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot="attachment-group"
			className={cn(
				'scroll-fade-x no-scrollbar flex min-w-0 snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start',
				className,
			)}
			{...props}
		/>
	);
}
