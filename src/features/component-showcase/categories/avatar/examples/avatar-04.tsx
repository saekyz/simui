import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar04() {
	return (
		<div>
			<Avatar className="border-border/50 size-10 rounded-lg border">
				<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
				<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
			</Avatar>
		</div>
	);
}
