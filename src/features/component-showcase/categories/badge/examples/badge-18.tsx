import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge18() {
	return (
		<div>
			<Badge className="h-fit gap-1.5 rounded-md py-[3px] pl-[3px]" variant="outline">
				<Badge className="gap-1.5 rounded-sm" variant="outline">
					<div className="size-3 rounded-full border-[3px] border-red-100 bg-red-500 dark:border-red-900" />
					<span className="truncate">Error</span>
				</Badge>
				<span className="truncate">There was a problem</span>
				<ArrowRightIcon />
			</Badge>
		</div>
	);
}
