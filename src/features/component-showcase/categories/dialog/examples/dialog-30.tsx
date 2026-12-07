import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { CircleCheckIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog30() {
	const [open, setOpen] = useState(false);
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Post setting</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-6 sm:max-w-[400px]">
					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-1">
							<div className="flex size-12 items-center justify-center rounded-full bg-emerald-100">
								<CircleCheckIcon className="size-6 text-emerald-600" />
							</div>
							<span className="text-lg font-semibold">Blog post published</span>
							<span className="text-muted-foreground text-sm">
								This blog post has been published. Team members will be able to edit this post and republish changes.
							</span>
						</div>
						<div className="flex flex-col gap-3">
							<Label className="flex items-start" htmlFor="x">
								<Switch className="mr-2" id="x" checked={true} />
								<div className="flex flex-col text-sm">
									<span className="font-medium">Share on X</span>
									<span className="text-muted-foreground font-normal">@trandongphuong</span>
								</div>
							</Label>
							<Label className="flex items-start" htmlFor="instagram">
								<Switch className="mr-2" id="instagram" checked={true} />
								<div className="flex flex-col text-sm">
									<span className="font-medium">Share on Instagram</span>
									<span className="text-muted-foreground font-normal">@phuonginsta</span>
								</div>
							</Label>
							<Label className="flex items-start" htmlFor="facebook">
								<Switch className="mr-2" id="facebook" />
								<div className="flex flex-col text-sm">
									<span className="font-medium">Share on Facebook</span>
									<span className="text-muted-foreground font-normal">@dongphuong</span>
								</div>
							</Label>
						</div>
						<div className="flex gap-2">
							<Button className="flex-1" variant="outline" size="sm" onClick={() => setOpen(false)}>
								Cancel
							</Button>
							<Button className="flex-1" size="sm" onClick={() => setOpen(false)}>
								Confirm
							</Button>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
