import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { DownloadIcon, FileTextIcon } from 'lucide-react';

export function Attachment01() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full">
				<AttachmentMedia>
					<FileTextIcon className="size-4" />
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>Project brief.pdf</AttachmentTitle>
					<AttachmentDescription>2.4 MB · PDF</AttachmentDescription>
				</AttachmentContent>
				<AttachmentActions>
					<AttachmentAction aria-label="Download Project brief.pdf">
						<DownloadIcon className="size-3" />
					</AttachmentAction>
				</AttachmentActions>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">File attachment with download action</p>
		</div>
	);
}
