import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CloudUploadIcon, XIcon } from 'lucide-react';

export function Notification25() {
	return (
		<div>
			<div className="bg-background max-w-[400px] rounded-md border p-4 shadow-lg">
				<div className="flex gap-3">
					<div className="flex size-9 shrink-0 items-center justify-center rounded-md border">
						<CloudUploadIcon className="size-4 shadow-xs" />
					</div>
					<div className="flex grow flex-col gap-3">
						<div className="space-y-1">
							<p className="text-sm font-semibold">Uploading ‘my-avatar.png’</p>
							<p className="text-muted-foreground text-sm">Please wait while we upload your file.</p>
						</div>
						<div className="flex-1">
							<Progress className="w-full" aria-labelledby="loading" value={65} />
						</div>
						<div className="flex gap-3">
							<button className="text-secondary-foreground h-5 text-xs hover:underline">Cancel</button>
							<button className="text-primary h-5 text-xs font-bold hover:underline">Upload another</button>
						</div>
					</div>
					<Button className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent" variant="ghost">
						<XIcon className="size-4 opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
					</Button>
				</div>
			</div>
		</div>
	);
}
