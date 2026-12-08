import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar05() {
	return (
		<div>
			<div className="relative">
				<Avatar className="border-border/50 size-10 border">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<div className="border-background absolute top-7.5 right-0 size-3 rounded-full border-[2px] bg-emerald-500" />
			</div>
		</div>
	);
}
