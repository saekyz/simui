import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { PaperclipIcon, XIcon } from 'lucide-react';

export function Attachment12() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="bg-muted w-full" size="sm">
				<AttachmentContent className="flex items-center gap-2">
					<PaperclipIcon className="size-4" />
					<AttachmentTitle>Project brief.pdf</AttachmentTitle>
				</AttachmentContent>
				<AttachmentActions>
					<AttachmentAction aria-label="Remove Project brief.pdf">
						<XIcon className="size-3" />
					</AttachmentAction>
				</AttachmentActions>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Compact inline attachment</p>
		</div>
	);
}
