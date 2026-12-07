import { Cropper, CropperCropArea, CropperDescription, CropperImage, type Area } from '@/components/sim/image-cropper';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';

const imageUrl = '/assets/backgrounds/bg-12.webp';

export function ImageCropper10() {
	const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
	const [croppedImageUrl, setCroppedImageUrl] = useState<string | null>(null);
	const cachedImage = useRef<HTMLImageElement | null>(null);
	function onCropChange(pixels: Area | null): void {
		setCroppedAreaPixels(pixels);
	}
	async function handleCrop(): Promise<void> {
		const pixels = croppedAreaPixels;
		if (!pixels) return;
		try {
			const croppedBlob = await getCroppedImg(imageUrl, pixels);
			if (!croppedBlob) {
				throw new Error('Failed to generate cropped image blob.');
			}
			const oldUrl = croppedImageUrl;
			if (oldUrl) {
				URL.revokeObjectURL(oldUrl);
			}
			setCroppedImageUrl(URL.createObjectURL(croppedBlob));
		} catch (error) {
			console.error('Error during cropping:', error);
			const oldUrl = croppedImageUrl;
			if (oldUrl) {
				URL.revokeObjectURL(oldUrl);
			}
			setCroppedImageUrl(null);
		}
	}
	async function getCroppedImg(
		imageSrc: string,
		pixelCrop: Area,
		outputWidth: number = pixelCrop.width,
		outputHeight: number = pixelCrop.height,
	): Promise<Blob | null> {
		try {
			cachedImage.current ??= await createImage(imageSrc);
			const image = cachedImage.current;
			const canvas = document.createElement('canvas');
			const ctx = canvas.getContext('2d');
			if (!ctx) {
				return null;
			}
			canvas.width = outputWidth;
			canvas.height = outputHeight;
			ctx.drawImage(
				image,
				pixelCrop.x,
				pixelCrop.y,
				pixelCrop.width,
				pixelCrop.height,
				0,
				0,
				outputWidth,
				outputHeight,
			);
			return new Promise((resolve) => {
				canvas.toBlob((blob) => {
					resolve(blob);
				}, 'image/jpeg');
			});
		} catch (error) {
			console.error('Error in getCroppedImg:', error);
			return null;
		}
	}
	function createImage(url: string): Promise<HTMLImageElement> {
		return new Promise((resolve, reject) => {
			const image = new Image();
			image.addEventListener('load', () => resolve(image));
			image.addEventListener('error', () => reject(new Error(`Failed to load image: ${url}`)));
			image.setAttribute('crossOrigin', 'anonymous');
			image.src = url;
		});
	}
	useEffect(() => {
		return () => {
			const url = croppedImageUrl;
			if (url?.startsWith('blob:')) {
				URL.revokeObjectURL(url);
			}
			cachedImage.current = null;
		};
	}, []);
	return (
		<div className="flex size-full flex-col items-center gap-2">
			<div className="flex w-full flex-col gap-4 md:flex-row">
				<Cropper
					className="h-80 w-full max-w-[600px] cursor-move"
					image={imageUrl}
					onCropChange={(event) => onCropChange(event)}>
					<CropperDescription className="sr-only" />
					<CropperImage />
					<CropperCropArea className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]" />
				</Cropper>
				<div className="flex w-26 flex-col gap-4">
					<Button disabled={!croppedAreaPixels} onClick={() => handleCrop()}>
						Crop preview
					</Button>
					<div className="aspect-square w-full shrink-0 overflow-hidden rounded-lg border">
						{croppedImageUrl ? (
							<img className="h-full w-full object-cover" alt="Cropped result" src={croppedImageUrl} />
						) : (
							<div className="bg-muted text-muted-foreground/80 flex h-full w-full items-center justify-center p-2 text-center text-xs">
								Image preview
							</div>
						)}
					</div>
				</div>
			</div>
			<p className="text-muted-foreground mt-2 w-full text-center text-xs" aria-live="polite" role="region">
				Cropper with image preview ·{' '}
				<a
					className="hover:text-foreground underline"
					href="https://github.com/origin-space/image-cropper"
					rel="noopener noreferrer"
					target="_blank">
					API
				</a>
			</p>
		</div>
	);
}
