import { Badge } from '@/components/ui/badge';

export function Badge13() {
	return (
		<div>
			<Badge className="gap-1.5 rounded-sm" variant="outline">
				<div className="size-1.5 rounded-full bg-emerald-500" />
				<span>Success</span>
			</Badge>
		</div>
	);
}
