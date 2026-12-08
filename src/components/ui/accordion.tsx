import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import * as React from 'react';

type AccordionProps =
	| (Omit<AccordionPrimitive.AccordionSingleProps, 'collapsible'> & { collapsible?: boolean })
	| AccordionPrimitive.AccordionMultipleProps;

export function Accordion({ className, ...props }: AccordionProps) {
	const rootProps = (props.type === 'single' ? { collapsible: true, ...props } : props) as React.ComponentProps<
		typeof AccordionPrimitive.Root
	>;
	return (
		<AccordionPrimitive.Root data-slot="accordion" className={cn('flex w-full flex-col', className)} {...rootProps} />
	);
}

/** `value` is optional: a stable generated id is used when it is omitted. */
export function AccordionItem({
	className,
	value,
	...props
}: Omit<React.ComponentProps<typeof AccordionPrimitive.Item>, 'value'> & { value?: string }) {
	const generated = React.useId();
	return (
		<AccordionPrimitive.Item
			data-slot="accordion-item"
			value={value ?? generated}
			className={cn('flex flex-col not-last:border-b', className)}
			{...props}
		/>
	);
}

export function AccordionTrigger({
	className,
	children,
	hideIcon = false,
	headerClassName,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & { hideIcon?: boolean; headerClassName?: string }) {
	return (
		<AccordionPrimitive.Header className={cn('flex', headerClassName)}>
			<AccordionPrimitive.Trigger
				data-slot="accordion-trigger"
				className={cn(
					'focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[length:--spacing(4)]',
					className,
				)}
				{...props}>
				{children}
				{!hideIcon && (
					<>
						<ChevronDown
							data-slot="accordion-trigger-icon"
							className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
						/>
						<ChevronUp
							data-slot="accordion-trigger-icon"
							className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
						/>
					</>
				)}
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	);
}

export function AccordionContent({
	className,
	innerClassName,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Content> & { innerClassName?: string }) {
	return (
		<AccordionPrimitive.Content
			data-slot="accordion-content"
			className={cn(
				'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm',
				className,
			)}
			{...props}>
			<div
				className={cn(
					'[&_a]:hover:text-foreground pt-0 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4',
					innerClassName,
				)}>
				{children}
			</div>
		</AccordionPrimitive.Content>
	);
}
