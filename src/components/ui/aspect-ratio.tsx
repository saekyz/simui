import { cn } from '@/lib/utils';
import * as React from 'react';

function parseRatio(value: number | string | undefined): number {
	if (value === undefined) return 1;
	const parsed =
		typeof value === 'string' && value.includes('/')
			? value
					.split('/')
					.map((v) => Number.parseInt(v, 10))
					.reduce((a, b) => a / b)
			: Number(value);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function AspectRatio({
	className,
	ratio,
	style,
	...props
}: React.ComponentProps<'div'> & { ratio?: number | string }) {
	return (
		<div
			data-slot="aspect-ratio"
			className={cn('relative aspect-(--ratio)', className)}
			style={{ ...style, ['--ratio' as string]: parseRatio(ratio) }}
			{...props}
		/>
	);
}
