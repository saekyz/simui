import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar15() {
	return (
		<div>
			<div className="flex -space-x-3.5">
				<Avatar className="border-background size-10 border-2">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-10 border-2">
					<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-10 border-2">
					<AvatarImage src="/assets/avatars/skylar-dias.png" alt="Skylar Dias" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-10 border-2">
					<AvatarImage src="/assets/avatars/alexis-sears.png" alt="Alexis Sears" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-10 border-2">
					<AvatarFallback className="bg-muted text-muted-foreground text-sm">+3</AvatarFallback>
				</Avatar>
			</div>
		</div>
	);
}
