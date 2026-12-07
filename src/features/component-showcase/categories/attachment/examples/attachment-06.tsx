import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { FileArchiveIcon, FileSpreadsheetIcon, FileTextIcon, XIcon, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface AttachmentItem {
	readonly id: number;
	readonly name: string;
	readonly meta: string;
	readonly icon: LucideIcon;
}

export function Attachment06() {
	const [attachments, setAttachments] = useState<AttachmentItem[]>([
		{ id: 1, name: 'Q4-report.pdf', meta: '1.2 MB · PDF', icon: FileTextIcon },
		{ id: 2, name: 'budget.xlsx', meta: '580 KB · Spreadsheet', icon: FileSpreadsheetIcon },
		{ id: 3, name: 'source-assets.zip', meta: '6.3 MB · Archive', icon: FileArchiveIcon },
	]);
	function remove(id: number): void {
		setAttachments((attachments) => attachments.filter((attachment) => attachment.id !== id));
	}
	return (
		<div className="w-full max-w-sm">
			<div className="flex flex-col gap-3" role="list" aria-label="Attached files">
				{attachments.length ? (
					attachments.map((attachment, index) => (
						<Attachment key={attachment.id} className="w-full" role="listitem">
							<AttachmentMedia>
								<attachment.icon className="size-4" />
							</AttachmentMedia>
							<AttachmentContent>
								<AttachmentTitle>{attachment.name}</AttachmentTitle>
								<AttachmentDescription>{attachment.meta}</AttachmentDescription>
							</AttachmentContent>
							<AttachmentActions>
								<AttachmentAction aria-label={'Remove ' + attachment.name} onClick={() => remove(attachment.id)}>
									<XIcon className="size-3" />
								</AttachmentAction>
							</AttachmentActions>
						</Attachment>
					))
				) : (
					<p className="text-muted-foreground py-8 text-center text-sm" role="status">
						All attachments removed
					</p>
				)}
			</div>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Removable file attachment list</p>
		</div>
	);
}
