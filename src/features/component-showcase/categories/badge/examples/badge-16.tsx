import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge16() {
	return (
		<div>
			<Badge className="h-fit gap-1.5 rounded-md py-[3px] pl-[3px]" variant="outline">
				<Badge className="gap-1.5 rounded-sm" variant="outline">
					<div className="size-3 rounded-full border-[3px] border-emerald-100 bg-emerald-500 dark:border-emerald-900" />
					<span className="truncate">Version 2.0</span>
				</Badge>
				<span className="truncate">New release, try it?</span>
				<ArrowRightIcon />
			</Badge>
		</div>
	);
}
