import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';

const shareUrl = 'https://simui.dev/JGGH0N';

export function Input50() {
	const [copied, setCopied] = useState<boolean>(false);
	// TODO inject: private readonly _clipboard = inject(Clipboard);
	function onCopy(): void {
		setCopied(true);
		_clipboard.copy(shareUrl);
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-50">
				Copy to clipboard
			</Label>
			<InputGroup>
				<InputGroupInput
					className="peer w-full pe-9 text-sm"
					readOnly
					id="input-50"
					type="email"
					size="sm"
					value={shareUrl}
				/>
				<InputGroupAddon align="inline-end">
					<InputGroupButton
						className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 ease absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] duration-150 outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed motion-reduce:transition-none"
						variant="link"
						size="icon-xs"
						disabled={copied}
						onClick={() => onCopy()}>
						<CopyIcon
							className={cn('transition-all motion-reduce:transition-none', {
								'scale-95 opacity-0': copied,
								'scale-100 opacity-100': !copied,
							})}
						/>
						<CheckIcon
							className={cn('absolute text-emerald-500 transition-all motion-reduce:transition-none', {
								'scale-95 opacity-0': !copied,
								'scale-100 opacity-100': copied,
							})}
						/>
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
