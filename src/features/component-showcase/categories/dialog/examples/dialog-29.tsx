import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';

export function Dialog29() {
	const [copied, setCopied] = useState<boolean>(false);
	const [open, setOpen] = useState(false);
	function onSelect(): void {
		setCopied(true);
		navigator.clipboard.writeText('I love React!');
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Publish post</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[500px]">
					<div className="flex flex-col gap-6">
						<div className="px-2 pt-2">
							<AspectRatio ratio={4 / 3}>
								<img
									className="absolute inset-0 size-full rounded-md object-cover"
									src="/assets/backgrounds/bg-01.jpg"
									alt="Logo"
								/>
							</AspectRatio>
						</div>
						<div className="flex flex-col gap-1 px-6 text-center">
							<span className="text-lg font-semibold">Blog post published</span>
							<span className="text-muted-foreground text-sm">
								This blog post has been published. Team members will be able to edit this post and republish changes.
							</span>
						</div>
						<div className="flex gap-2 px-6 pb-6">
							<Button className="flex-1" variant="outline" size="sm" disabled={copied} onClick={() => onSelect()}>
								<div className="relative flex items-center justify-center">
									<CopyIcon
										className={cn('size-4 transition-all motion-reduce:transition-none', {
											'scale-95 opacity-0': copied,
											'scale-100 opacity-100': !copied,
										})}
									/>
									<CheckIcon
										className={cn('absolute size-4 text-emerald-500 transition-all motion-reduce:transition-none', {
											'scale-95 opacity-0': !copied,
											'scale-100 opacity-100': copied,
										})}
									/>
								</div>
								<span>Copy link</span>
							</Button>
							<Button className="flex-1" size="sm" onClick={() => setOpen(false)}>
								Finished
							</Button>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
