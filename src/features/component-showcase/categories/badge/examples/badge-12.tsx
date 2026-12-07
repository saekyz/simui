import { Badge } from '@/components/ui/badge';
import { ArrowUpIcon } from 'lucide-react';

export function Badge12() {
	return (
		<div>
			<Badge variant="outline">
				<span>Up trend</span>
				<ArrowUpIcon className="text-primary" />
			</Badge>
		</div>
	);
}
