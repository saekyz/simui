import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { Button } from '@/components/ui/button';
import { Card, CardFooter } from '@/components/ui/card';
import { CircleCheckIcon, Trash2Icon } from 'lucide-react';

export function Attachment14() {
	return (
		<div className="w-full max-w-sm">
			<Card className="bg-muted w-full gap-0 rounded-[16px] p-0.5 pb-0 shadow-none">
				<Attachment className="bg-background w-full items-start" state="done">
					<div className="flex size-8 shrink-0 items-center self-stretch">
						<svg className="inline-block size-full" viewBox="0 0 48 48" aria-hidden="true">
							<g transform="translate(3)">
								<path
									className="fill-slate-500 stroke-slate-500"
									d="M8 1h21.586L41 12.414V40a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Z"
									strokeWidth="2"
								/>
								<path className="fill-slate-400" d="M33 13h9v-1L30 0h-1v9a4 4 0 0 0 4 4Z" />
								<path
									className="fill-white"
									transform="translate(5 5) scale(.5833)"
									d="M22 13v7a1 1 0 0 1-1 1h-8v-8h9Zm-11 0v8H3a1 1 0 0 1-1-1v-7h9Zm0-10v8H2V4a1 1 0 0 1 1-1h8Zm10 0a1 1 0 0 1 1 1v7h-9V3h8Z"
								/>
								<text className="text-ui-control-xs fill-white font-bold" x="21" y="40" textAnchor="middle">
									XLSX
								</text>
							</g>
						</svg>
					</div>
					<AttachmentContent>
						<AttachmentTitle>create-ui.xlsx</AttachmentTitle>
						<AttachmentDescription>
							<span className="flex items-center gap-1">
								<CircleCheckIcon className="size-3 text-emerald-500" />
								<span className="text-muted-foreground">Completed</span>
								<span>· 2.3 MB</span>
							</span>
						</AttachmentDescription>
					</AttachmentContent>
					<AttachmentActions>
						<AttachmentAction aria-label="Remove create-ui.xlsx">
							<Trash2Icon className="size-3" />
						</AttachmentAction>
					</AttachmentActions>
				</Attachment>
				<CardFooter className="bg-muted items-start gap-1 px-1.5 pt-1.5 pb-2">
					<Button className="flex-1" variant="outline" size="sm">
						Change
					</Button>
					<Button className="flex-1" size="sm">
						Download
					</Button>
				</CardFooter>
			</Card>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">
				Completed attachment card with footer actions
			</p>
		</div>
	);
}
