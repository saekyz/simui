import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
	type AttachmentState,
} from '@/components/ui/attachment';
import { CircleCheckIcon, RefreshCwIcon, TriangleAlertIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Attachment07() {
	const [state, setState] = useState<AttachmentState>('error');
	function retry(): void {
		setState('done');
	}
	return (
		<div className="w-full max-w-sm">
			<Attachment className="w-full" state={state}>
				<AttachmentMedia>
					{createElement(state === 'error' ? TriangleAlertIcon : CircleCheckIcon, { className: 'size-4' })}
				</AttachmentMedia>
				<AttachmentContent>
					<AttachmentTitle>customer-data.csv</AttachmentTitle>
					<AttachmentDescription aria-live="polite">
						{state === 'error' ? 'Upload interrupted · Try again' : 'Upload complete · 936 KB'}
					</AttachmentDescription>
				</AttachmentContent>
				{state === 'error' ? (
					<AttachmentActions>
						<AttachmentAction aria-label="Retry customer-data.csv upload" onClick={() => retry()}>
							<RefreshCwIcon className="size-3" />
						</AttachmentAction>
					</AttachmentActions>
				) : null}
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Failed attachment with retry action</p>
		</div>
	);
}
