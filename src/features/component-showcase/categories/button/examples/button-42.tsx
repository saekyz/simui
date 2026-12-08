import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group';
import { ChevronDownIcon, GitForkIcon } from 'lucide-react';

export function Button42() {
	return (
		<div>
			<ButtonGroup>
				<Button size="sm">
					<GitForkIcon className="opacity-60" /> Fork{' '}
					<span className="border-primary-foreground/30 text-primary-foreground/60 ms-1 inline-flex h-5 max-h-full items-center rounded border px-1 font-[inherit] text-[0.625rem] font-medium">
						18
					</span>
				</Button>
				<ButtonGroupSeparator className="bg-primary/70" />
				<Button size="sm">
					<ChevronDownIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
