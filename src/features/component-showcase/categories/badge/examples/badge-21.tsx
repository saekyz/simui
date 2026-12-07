import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge21() {
	return (
		<div>
			<Badge
				className="h-fit gap-2 border-amber-200 bg-amber-50 py-[3px] pl-[3px] hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950 dark:hover:bg-amber-900"
				variant="outline">
				<Badge
					className="bg-background truncate border-amber-200 text-amber-600 select-none dark:border-amber-800"
					variant="outline">
					Warning
				</Badge>
				<span className="truncate text-amber-600 select-none">Password expired in 3 days</span>
				<ArrowRightIcon className="text-amber-600" />
			</Badge>
		</div>
	);
}
