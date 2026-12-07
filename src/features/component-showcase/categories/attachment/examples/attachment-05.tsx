import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { DownloadIcon, XIcon } from 'lucide-react';

export function Attachment05() {
	return (
		<div className="w-full max-w-sm">
			<AttachmentGroup className="mx-auto max-w-fit" role="list" aria-label="Image attachments">
				<Attachment orientation="vertical" role="listitem">
					<AttachmentMedia variant="image">
						<img src="/assets/backgrounds/bg-03.jpg" alt="Coastal landscape preview" width="120" height="120" />
					</AttachmentMedia>
					<AttachmentContent>
						<AttachmentTitle>coast.jpg</AttachmentTitle>
						<AttachmentDescription>2.1 MB</AttachmentDescription>
					</AttachmentContent>
					<AttachmentActions>
						<AttachmentAction aria-label="Download coast.jpg">
							<DownloadIcon className="size-3" />
						</AttachmentAction>
					</AttachmentActions>
				</Attachment>
				<Attachment orientation="vertical" role="listitem">
					<AttachmentMedia variant="image">
						<img src="/assets/backgrounds/bg-05.jpg" alt="Abstract landscape preview" width="120" height="120" />
					</AttachmentMedia>
					<AttachmentContent>
						<AttachmentTitle>cover-art.jpg</AttachmentTitle>
						<AttachmentDescription>3.7 MB</AttachmentDescription>
					</AttachmentContent>
					<AttachmentActions>
						<AttachmentAction aria-label="Remove cover-art.jpg">
							<XIcon className="size-3" />
						</AttachmentAction>
					</AttachmentActions>
				</Attachment>
			</AttachmentGroup>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Vertical image attachment group</p>
		</div>
	);
}
