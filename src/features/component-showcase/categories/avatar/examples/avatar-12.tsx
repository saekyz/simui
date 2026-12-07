import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar12() {
	return (
		<div>
			<div className="flex -space-x-2">
				<Avatar className="border-background size-6 border">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-6 border">
					<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-6 border">
					<AvatarImage src="/assets/avatars/skylar-dias.png" alt="Skylar Dias" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<Avatar className="border-background size-6 border">
					<AvatarImage src="/assets/avatars/alexis-sears.png" alt="Alexis Sears" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
			</div>
		</div>
	);
}
