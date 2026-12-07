import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { attachmentComponents } from './attachment.registry';

export function AttachmentPage() {
	return (
		<>
			<ComponentHeader
				name="Attachment"
				description="Display file metadata, previews, upload states, and grouped attachments in a compact, consistent format."
			/>
			<PageGrid components={attachmentComponents} />
		</>
	);
}
