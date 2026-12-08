import { cn } from '@/lib/utils';
import { Cropper as CropperPrimitive } from '@origin-space/image-cropper';
import * as React from 'react';

export type Area = { x: number; y: number; width: number; height: number };

/**
 * Interactive image cropper (zoom with wheel/pinch, pan with mouse/touch/arrow keys).
 * Built on `@origin-space/image-cropper`, which the Angular `@sim-space/image-cropper` mirrored.
 */
/** Keeps a callback's identity stable so the cropper's internal effects don't re-run on every render. */
function useStableCallback<T extends ((...args: never[]) => void) | undefined>(callback: T): T {
	const ref = React.useRef(callback);
	React.useLayoutEffect(() => {
		ref.current = callback;
	});
	const stable = React.useCallback((...args: never[]) => ref.current?.(...args), []);
	return (callback ? stable : undefined) as T;
}

export function Cropper({
	className,
	onCropChange,
	onZoomChange,
	...props
}: React.ComponentProps<typeof CropperPrimitive.Root>) {
	return (
		<CropperPrimitive.Root
			data-slot="cropper"
			className={cn('relative block overflow-hidden outline-none', className)}
			onCropChange={useStableCallback(onCropChange)}
			onZoomChange={useStableCallback(onZoomChange)}
			{...props}
		/>
	);
}

export function CropperDescription({ className, ...props }: React.ComponentProps<typeof CropperPrimitive.Description>) {
	return (
		<CropperPrimitive.Description data-slot="cropper-description" className={cn('sr-only', className)} {...props} />
	);
}

export function CropperImage({ className, ...props }: React.ComponentProps<typeof CropperPrimitive.Image>) {
	return (
		<CropperPrimitive.Image
			data-slot="cropper-image"
			className={cn('pointer-events-none block size-full', className)}
			{...props}
		/>
	);
}

export function CropperCropArea({ className, ...props }: React.ComponentProps<typeof CropperPrimitive.CropArea>) {
	return <CropperPrimitive.CropArea data-slot="cropper-crop-area" className={cn('block', className)} {...props} />;
}
