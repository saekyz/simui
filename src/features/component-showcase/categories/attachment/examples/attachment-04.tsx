import {
	Attachment,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { CircleXIcon } from 'lucide-react';

export function Attachment04() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full" state="error">
				<AttachmentMedia>
					<CircleXIcon className="size-4" />
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>brand-assets.zip</AttachmentTitle>
					<AttachmentDescription>Upload failed · File is too large</AttachmentDescription>
				</AttachmentContent>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Attachment in failed upload state</p>
		</div>
	);
}
