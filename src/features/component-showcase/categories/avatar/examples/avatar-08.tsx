import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar08() {
	return (
		<div>
			<div className="relative">
				<Avatar className="border-border/50 size-10 rounded-lg border">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<div className="border-background absolute -top-1 -right-1 size-3 rounded-full border-2 bg-emerald-500" />
			</div>
		</div>
	);
}
