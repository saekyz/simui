import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge19() {
	return (
		<div>
			<Badge className="h-fit gap-1.5 rounded-md py-[3px] pr-[3px]" variant="outline">
				<span className="truncate">New release, try it?</span>
				<Badge className="gap-1.5 rounded-sm" variant="outline">
					<div className="size-3 rounded-full border-[3px] border-emerald-100 bg-emerald-500 dark:border-emerald-900" />
					<span className="truncate">Version 2.0</span>
					<ArrowRightIcon />
				</Badge>
			</Badge>
		</div>
	);
}
