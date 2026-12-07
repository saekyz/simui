import { Attachment, AttachmentAction, AttachmentActions } from '@/components/ui/attachment';
import { XIcon } from 'lucide-react';
import { useState } from 'react';

interface ImageAttachment {
	readonly id: number;
	readonly name: string;
	readonly preview: string;
}

export function Attachment10() {
	const [attachments, setAttachments] = useState<ImageAttachment[]>([
		{ id: 1, name: 'bg-03.jpg', preview: '/assets/backgrounds/bg-03.jpg' },
		{ id: 2, name: 'bg-04.jpg', preview: '/assets/backgrounds/bg-04.jpg' },
		{ id: 3, name: 'bg-05.jpg', preview: '/assets/backgrounds/bg-05.jpg' },
	]);
	function remove(id: number): void {
		setAttachments((attachments) => attachments.filter((attachment) => attachment.id !== id));
	}
	return (
		<div className="block w-full max-w-[600px]">
			<div className="grid grid-cols-2 gap-4 md:grid-cols-3" role="list" aria-label="Image attachments">
				{attachments.length ? (
					attachments.map((attachment, index) => (
						<Attachment
							key={attachment.id}
							className="relative aspect-square min-w-0 overflow-visible rounded-3xl border-0 bg-transparent p-0 shadow-none"
							role="listitem">
							<img
								className="size-full rounded-[inherit] object-cover"
								src={attachment.preview}
								alt={attachment.name + ' preview'}
							/>
							<AttachmentActions className="absolute -end-2 -top-2">
								<AttachmentAction
									className="border-background rounded-full border-2"
									variant="default"
									aria-label={'Remove ' + attachment.name}
									onClick={() => remove(attachment.id)}>
									<XIcon className="size-3" />
								</AttachmentAction>
							</AttachmentActions>
						</Attachment>
					))
				) : (
					<p className="text-muted-foreground col-span-full py-12 text-center text-sm" role="status">
						All attachments removed
					</p>
				)}
			</div>
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Removable image attachment grid</p>
		</div>
	);
}
