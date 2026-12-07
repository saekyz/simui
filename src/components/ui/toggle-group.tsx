import { cn } from '@/lib/utils';
import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';
import * as React from 'react';
import { toggleVariants, type ToggleVariants } from './toggle';

const ToggleGroupContext = React.createContext<ToggleVariants & { spacing: number }>({
	size: 'default',
	variant: 'default',
	spacing: 0,
});

export function ToggleGroup({
	className,
	variant,
	size,
	spacing = 0,
	orientation = 'horizontal',
	children,
	style,
	...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> & ToggleVariants & { spacing?: number }) {
	return (
		<ToggleGroupPrimitive.Root
			data-slot="toggle-group"
			data-variant={variant ?? 'default'}
			data-size={size ?? 'default'}
			data-spacing={spacing}
			data-orientation={orientation}
			orientation={orientation}
			style={{ ...style, ['--gap' as string]: spacing }}
			className={cn(
				'group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-md data-vertical:flex-col data-vertical:items-stretch data-[spacing=0]:data-[variant=outline]:shadow-xs',
				className,
			)}
			{...props}>
			<ToggleGroupContext.Provider value={{ variant, size, spacing }}>{children}</ToggleGroupContext.Provider>
		</ToggleGroupPrimitive.Root>
	);
}

export function ToggleGroupItem({
	className,
	variant,
	size,
	...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & ToggleVariants) {
	const context = React.useContext(ToggleGroupContext);
	const resolvedVariant = context.variant || variant || 'default';
	const resolvedSize = context.size || size || 'default';
	return (
		<ToggleGroupPrimitive.Item
			data-slot="toggle-group-item"
			data-variant={resolvedVariant}
			data-size={resolvedSize}
			data-spacing={context.spacing}
			className={cn(
				'shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 group-data-[spacing=0]/toggle-group:shadow-none focus:z-10 focus-visible:z-10 data-[state=on]:bg-muted group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-s-md group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-md group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-e-md group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-md group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-s-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-s group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t',
				toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
				className,
			)}
			{...props}
		/>
	);
}
