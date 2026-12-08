import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge17() {
	return (
		<div>
			<Badge className="h-fit gap-1.5 rounded-md py-[3px] pl-[3px]" variant="outline">
				<Badge className="gap-1.5 rounded-sm" variant="outline">
					<div className="size-3 rounded-full border-[3px] border-amber-100 bg-amber-500 dark:border-amber-900" />
					<span className="truncate">Warning</span>
				</Badge>
				<span className="truncate">Might be a problem</span>
				<ArrowRightIcon />
			</Badge>
		</div>
	);
}
