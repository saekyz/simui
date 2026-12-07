import { Cropper, CropperCropArea, CropperDescription, CropperImage, type Area } from '@/components/sim/image-cropper';
import { useState } from 'react';

export function ImageCropper09() {
	const [cropArea, setCropArea] = useState<Area | null>(null);
	function onCropChange(area: Area | null): void {
		setCropArea(area);
	}
	function onZoomChange(zoom: number): void {
		console.log('Zoom changed:', zoom);
	}
	return (
		<div className="flex size-full flex-col items-center gap-2">
			<div className="flex w-full max-w-[600px] flex-col items-center gap-2">
				<Cropper
					className="h-80 w-full cursor-move"
					image="assets/backgrounds/bg-11.webp"
					onCropChange={(event) => onCropChange(event)}
					onZoomChange={(event) => onZoomChange(event)}>
					<CropperDescription className="sr-only" />
					<CropperImage />
					<CropperCropArea className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]" />
				</Cropper>
				{cropArea ? (
					<div className="bg-muted text-foreground/80 w-full overflow-auto rounded-md border px-4 py-3 font-mono text-xs">
						<code>
							<pre>{/* TODO pipe json */ jsonPipe(cropArea)}</pre>
						</code>
					</div>
				) : null}
			</div>
			<p className="text-muted-foreground mt-2 w-full text-center text-xs">
				Cropper with crop data output ·{' '}
				<a className="underline" href="https://github.com/dofu-lab/image-cropper" rel="noreferrer" target="_blank">
					API
				</a>
			</p>
		</div>
	);
}
