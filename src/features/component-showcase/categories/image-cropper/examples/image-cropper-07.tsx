import { Cropper, CropperCropArea, CropperDescription, CropperImage, type Area } from '@/components/sim/image-cropper';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

export function ImageCropper07() {
	const [value, setValue] = useState<number[]>([1]);
	const zoomValue = value[0];
	function onCropChange(area: Area | null): void {
		console.log('Crop changed:', area);
	}
	function onZoomChange(zoom: number): void {
		setValue([zoom]);
	}
	return (
		<div className="flex size-full flex-col items-center gap-2">
			<div className="flex w-full flex-col items-center gap-4">
				<Cropper
					className="h-80 w-full max-w-[600px] cursor-move"
					image="/assets/backgrounds/bg-09.webp"
					zoom={zoomValue}
					onCropChange={(event) => onCropChange(event)}
					onZoomChange={(event) => onZoomChange(event)}>
					<CropperDescription className="sr-only" />
					<CropperImage />
					<CropperCropArea className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]" />
				</Cropper>
				<div className="mx-auto flex w-full max-w-80 items-center gap-3">
					<Slider min={1} max={3} step={0.1} value={value} onValueChange={setValue} />
					<span className="text-sm">{zoomValue.toLocaleString('en-US', { maximumFractionDigits: 1 })}x</span>
				</div>
			</div>
			<p className="text-muted-foreground mt-2 w-full text-center text-xs">
				Cropper with zoom slider ·{' '}
				<a className="underline" href="https://github.com/dofu-lab/image-cropper" rel="noreferrer" target="_blank">
					API
				</a>
			</p>
		</div>
	);
}
