import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { XIcon } from 'lucide-react';

export function Attachment02() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full">
				<AttachmentMedia variant="image">
					<img src="/assets/backgrounds/bg-01.jpg" alt="Mountain landscape preview" width="40" height="40" />
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>mountain-view.jpg</AttachmentTitle>
					<AttachmentDescription>1.8 MB · JPEG</AttachmentDescription>
				</AttachmentContent>
				<AttachmentActions>
					<AttachmentAction aria-label="Remove mountain-view.jpg">
						<XIcon className="size-3" />
					</AttachmentAction>
				</AttachmentActions>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Image attachment with remove action</p>
		</div>
	);
}
