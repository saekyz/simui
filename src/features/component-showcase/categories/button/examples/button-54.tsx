import { Button } from '@/components/ui/button';
import { ChevronRightIcon } from 'lucide-react';

export function Button54() {
	return (
		<div>
			<Button className="group/btn54 h-auto gap-4 py-3 text-left" variant="outline">
				<div className="space-y-1">
					<h3>Talent Agency</h3>
					<p className="text-muted-foreground font-normal whitespace-break-spaces">Matches for your roster</p>
				</div>
				<ChevronRightIcon className="opacity-60 transition-transform motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn54:translate-x-0.5" />
			</Button>
		</div>
	);
}
