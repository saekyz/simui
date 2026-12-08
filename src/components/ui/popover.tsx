import { cn } from '@/lib/utils';
import { Popover as PopoverPrimitive } from 'radix-ui';
import * as React from 'react';

export function Popover(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
	return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export function PopoverTrigger(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
	return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverAnchor(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
	return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export const popoverContentClass =
	'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 relative z-50 flex w-72 origin-(--radix-popover-content-transform-origin) flex-col gap-4 rounded-md p-4 text-sm shadow-md ring-1 outline-none duration-100';

export function PopoverContent({
	className,
	align = 'center',
	sideOffset = 0,
	unstyled = false,
	...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & {
	/** Render only the positioned layer, without the popover surface styles (Helm `*hlmPopoverPortal` on a plain element). */
	unstyled?: boolean;
}) {
	return (
		<PopoverPrimitive.Portal>
			<PopoverPrimitive.Content
				data-slot="popover-content"
				align={align}
				sideOffset={sideOffset}
				className={cn(unstyled ? 'z-50 outline-none' : popoverContentClass, className)}
				{...props}
			/>
		</PopoverPrimitive.Portal>
	);
}

export function PopoverClose(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
	return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

export function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
	return <div data-slot="popover-header" className={cn('flex flex-col gap-1 text-sm', className)} {...props} />;
}

export function PopoverTitle({ className, ...props }: React.ComponentProps<'div'>) {
	return <div data-slot="popover-title" className={cn('font-medium', className)} {...props} />;
}

export function PopoverDescription({ className, ...props }: React.ComponentProps<'p'>) {
	return <p data-slot="popover-description" className={cn('text-muted-foreground', className)} {...props} />;
}
