import { Badge } from '@/components/ui/badge';

export function Badge15() {
	return (
		<div>
			<Badge className="gap-1.5 rounded-sm" variant="outline">
				<div className="size-1.5 rounded-full bg-red-500" />
				<span>Error</span>
			</Badge>
		</div>
	);
}
