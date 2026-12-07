import { FacebookIcon, LinkedinIcon } from '@/components/icons/brand-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, CodeIcon, CopyIcon, MailIcon } from 'lucide-react';
import { useState } from 'react';

const shareUrl = 'https://simui.dev/JGGH0N';

export function Popover04() {
	const [copied, setCopied] = useState<boolean>(false);
	// TODO inject: private readonly clipboard = inject(Clipboard);
	function onCopy(): void {
		setCopied(true);
		clipboard.copy(shareUrl);
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						Share
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid gap-3" sideOffset={5}>
					<div className="text-center text-sm font-medium">Share code</div>
					<div className="flex items-center justify-center gap-2">
						<Button className="relative size-9" variant="outline" size="icon">
							<CodeIcon className="size-4" />
						</Button>
						<Button className="relative size-9" variant="outline" size="icon">
							<FacebookIcon className="size-4" />
						</Button>
						<Button className="relative size-9" variant="outline" size="icon">
							<MailIcon className="size-4" />
						</Button>
						<Button className="relative size-9" variant="outline" size="icon">
							<LinkedinIcon className="size-4" />
						</Button>
					</div>
					<div className="relative">
						<div className="w-full">
							<div className="relative">
								<Input className="peer w-full pe-9 text-sm" type="email" size="sm" value={shareUrl} />
								<Button
									className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 ease absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] duration-150 outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed motion-reduce:transition-none"
									variant="link"
									size="icon"
									disabled={copied}
									onClick={() => onCopy()}>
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
								</Button>
							</div>
						</div>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
