import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { imageCropperComponents } from './image-cropper.registry';

export function ImageCropperPage() {
	return (
		<>
			<ComponentHeader
				name="Image Cropper"
				description="Crop, zoom, and preview images with a flexible and accessible image cropper."
			/>
			<PageGrid components={imageCropperComponents} />
		</>
	);
}
