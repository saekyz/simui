import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar18() {
	return (
		<div>
			<div className="bg-background flex rounded-full border p-1 shadow-sm">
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
				<div className="text-muted-foreground flex items-center justify-center px-1 text-xs">
					Trusted by <span className="text-primary p-1 font-semibold">50K+</span> developers.
				</div>
			</div>
		</div>
	);
}
