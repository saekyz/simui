import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { Progress } from '@/components/ui/progress';
import { FileTextIcon, Trash2Icon } from 'lucide-react';

const progressValue = 100;

export function Attachment11() {
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full items-start" state="done">
				<AttachmentMedia>
					<FileTextIcon className="size-4" />
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>Project brief.pdf</AttachmentTitle>
					<AttachmentDescription>Upload complete · 2.4 MB</AttachmentDescription>
					<Progress className="w-full" value={progressValue} />
				</AttachmentContent>
				<AttachmentActions className="flex-col justify-between self-stretch">
					<AttachmentAction aria-label="Remove Project brief.pdf">
						<Trash2Icon className="size-3" />
					</AttachmentAction>
					<span>{progressValue}%</span>
				</AttachmentActions>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Attachment with completed progress</p>
		</div>
	);
}
