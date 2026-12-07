import {
	Attachment,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { CloudUploadIcon } from 'lucide-react';

export function Attachment03() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full" state="uploading">
				<AttachmentMedia>
					<CloudUploadIcon className="size-4" />
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>product-demo.mov</AttachmentTitle>
					<AttachmentDescription>Uploading · 68%</AttachmentDescription>
				</AttachmentContent>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Attachment in uploading state</p>
		</div>
	);
}
