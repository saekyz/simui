import { Cropper, CropperCropArea, CropperDescription, CropperImage, type Area } from '@/components/sim/image-cropper';

export function ImageCropper08() {
	function onCropChange(area: Area | null): void {
		console.log('Crop changed:', area);
	}
	function onZoomChange(zoom: number): void {
		console.log('Zoom changed:', zoom);
	}
	return (
		<div className="flex size-full flex-col items-center gap-2">
			<Cropper
				className="h-80 w-full max-w-[600px] cursor-move"
				image="/assets/backgrounds/bg-10.webp"
				minZoom={2}
				maxZoom={10}
				onCropChange={(event) => onCropChange(event)}
				onZoomChange={(event) => onZoomChange(event)}>
				<CropperDescription className="sr-only" />
				<CropperImage />
				<CropperCropArea className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]" />
			</Cropper>
			<p className="text-muted-foreground mt-2 w-full text-center text-xs">
				Cropper with custom zoom limits ·{' '}
				<a className="underline" href="https://github.com/dofu-lab/image-cropper" rel="noreferrer" target="_blank">
					API
				</a>
			</p>
		</div>
	);
}
