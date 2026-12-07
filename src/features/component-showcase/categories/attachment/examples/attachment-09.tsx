import { Attachment, AttachmentContent, AttachmentDescription, AttachmentTitle } from '@/components/ui/attachment';
import { Badge } from '@/components/ui/badge';

interface AttachmentCard {
	readonly name: string;
	readonly description: string;
	readonly type: 'document' | 'image' | 'video' | 'audio' | 'featured';
	readonly size?: string;
}
const attachment: AttachmentCard = {
	name: 'Product Specs',
	description: 'Technical documentation',
	type: 'document',
	size: '1.2 MB',
};

export function Attachment09() {
	return (
		<div className="block w-full max-w-sm min-w-0">
			<Attachment className="w-full max-w-sm flex-col items-stretch justify-between gap-3 rounded-xl p-4 shadow-none">
				<AttachmentContent className="w-full">
					<AttachmentTitle>{attachment.name}</AttachmentTitle>
					<AttachmentDescription>{attachment.description}</AttachmentDescription>
				</AttachmentContent>
				<div className="flex min-w-0 items-center justify-between gap-3">
					{attachment.type === 'document' ? (
						<Badge
							className="h-6 rounded-md border-emerald-200 bg-emerald-50 px-2 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
							variant="outline">
							document
						</Badge>
					) : attachment.type === 'image' ? (
						<Badge
							className="h-6 rounded-md border-blue-200 bg-blue-50 px-2 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300"
							variant="outline">
							image
						</Badge>
					) : attachment.type === 'video' ? (
						<Badge
							className="h-6 rounded-md border-violet-200 bg-violet-50 px-2 text-violet-700 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-300"
							variant="outline">
							video
						</Badge>
					) : attachment.type === 'audio' ? (
						<Badge
							className="h-6 rounded-md border-rose-200 bg-rose-50 px-2 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300"
							variant="outline">
							audio
						</Badge>
					) : attachment.type === 'featured' ? (
						<Badge
							className="h-6 rounded-md border-amber-300 bg-amber-50 px-2 text-amber-700 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300"
							variant="outline">
							featured
						</Badge>
					) : null}
					{attachment.size ? <span className="text-muted-foreground shrink-0 text-sm">{attachment.size}</span> : null}
				</div>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Attachment card with type badge</p>
		</div>
	);
}
