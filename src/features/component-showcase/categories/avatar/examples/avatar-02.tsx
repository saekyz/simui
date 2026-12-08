import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Avatar02() {
	return (
		<div>
			<Avatar className="border-border/50 size-10 border">
				<AvatarFallback className="bg-muted">ML</AvatarFallback>
			</Avatar>
		</div>
	);
}
