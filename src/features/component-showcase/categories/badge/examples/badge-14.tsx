import { Badge } from '@/components/ui/badge';

export function Badge14() {
	return (
		<div>
			<Badge className="gap-1.5 rounded-sm" variant="outline">
				<div className="size-1.5 rounded-full bg-amber-500" />
				<span>Warning</span>
			</Badge>
		</div>
	);
}
