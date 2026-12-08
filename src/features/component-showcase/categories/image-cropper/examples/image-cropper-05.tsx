import { Cropper, CropperCropArea, CropperDescription, CropperImage, type Area } from '@/components/sim/image-cropper';

export function ImageCropper05() {
	function onCropChange(area: Area | null): void {
		console.log('Crop changed:', area);
	}
	function onZoomChange(zoom: number): void {
		console.log('Zoom changed:', zoom);
	}
	return (
		<div className="flex size-full flex-col items-center justify-center gap-2">
			<Cropper
				className="aspect-square size-80 cursor-move"
				image="/assets/backgrounds/bg-07.webp"
				cropPadding={0}
				onCropChange={(event) => onCropChange(event)}
				onZoomChange={(event) => onZoomChange(event)}>
				<CropperDescription className="sr-only" />
				<CropperImage />
				<CropperCropArea className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-blue-500 shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]" />
			</Cropper>
			<p className="text-muted-foreground mt-2 w-full text-center text-xs">
				Cropper with full size crop area ·{' '}
				<a className="underline" href="https://github.com/dofu-lab/image-cropper" rel="noreferrer" target="_blank">
					API
				</a>
			</p>
		</div>
	);
}
