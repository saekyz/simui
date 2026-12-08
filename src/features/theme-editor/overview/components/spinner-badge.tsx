import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';

export function SpinnerBadge() {
	return (
		<div>
			<div className="flex items-center gap-2">
				<Badge className="rounded-full">
					<Spinner className="text-xs" /> Loading
				</Badge>
				<Badge className="rounded-full" variant="secondary">
					<Spinner className="text-xs" /> Syncing
				</Badge>
				<Badge className="rounded-full" variant="outline">
					<Spinner className="text-xs" /> Updating
				</Badge>
			</div>
		</div>
	);
}
