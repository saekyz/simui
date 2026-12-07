import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function Avatar11() {
	return (
		<div>
			<div className="relative">
				<Avatar className="border-border/50 size-10 rounded-lg border">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Badge className="border-background absolute -top-1 -right-1 flex size-4 items-center justify-center p-0">
					9
				</Badge>
			</div>
		</div>
	);
}
