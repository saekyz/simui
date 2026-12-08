import { Badge } from '@/components/ui/badge';
import { ArrowRightIcon } from 'lucide-react';

export function Badge20() {
	return (
		<div>
			<Badge
				className="h-fit gap-2 border-emerald-200 bg-emerald-50 py-[3px] pl-[3px] hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:hover:bg-emerald-900"
				variant="outline">
				<Badge
					className="bg-background truncate border-emerald-200 text-emerald-600 select-none dark:border-emerald-800"
					variant="outline">
					Success
				</Badge>
				<span className="truncate text-emerald-600 select-none">Profile is updated</span>
				<ArrowRightIcon className="text-emerald-600" />
			</Badge>
		</div>
	);
}
