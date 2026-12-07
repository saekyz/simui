import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge22() {
	return (
		<div>
			<Badge
				className="h-fit gap-2 border-red-200 bg-red-50 py-[3px] pl-[3px] hover:bg-red-100 dark:border-red-800 dark:bg-red-950 dark:hover:bg-red-900"
				variant="outline">
				<Badge
					className="bg-background truncate border-red-200 text-red-600 select-none dark:border-red-800"
					variant="outline">
					Error
				</Badge>
				<span className="truncate text-red-600 select-none">Something went wrong</span>
				<ArrowRightIcon className="text-red-600" />
			</Badge>
		</div>
	);
}
