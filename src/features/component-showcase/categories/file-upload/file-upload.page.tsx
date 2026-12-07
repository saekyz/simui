import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { fileUploadComponents } from './file-upload.registry';

export function FileUploadPage() {
	return (
		<>
			<ComponentHeader
				name="File upload"
				description="Component for uploading and managing files with support for drag and drop, file selection, and progress tracking"
			/>
			<PageGrid components={fileUploadComponents} />
		</>
	);
}
