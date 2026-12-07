import { cn } from '@/lib/utils';
import { Check, Minus } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import * as React from 'react';

export function Checkbox({
	className,
	checkIcon,
	...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
	/** Replaces the default check icon (Helm `checkIconName`). */
	checkIcon?: React.ReactNode;
}) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				'peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:border-primary aria-invalid:aria-checked:border-primary aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 flex size-4 shrink-0 cursor-default items-center justify-center rounded-[4px] border shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3',
				className,
			)}
			{...props}>
			<CheckboxPrimitive.Indicator className="group/indicator flex items-center justify-center text-current transition-none [&>svg]:text-[length:--spacing(3.5)]">
				{props.checked === 'indeterminate' ? <Minus /> : (checkIcon ?? <Check />)}
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}
