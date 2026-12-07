import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function Avatar17() {
	return (
		<div>
			<div className="bg-background flex items-center rounded-full border p-1 shadow-sm">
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
				</div>
				<Button
					className="text-muted-foreground hover:text-foreground flex items-center justify-center rounded-full bg-transparent px-3 text-xs shadow-none hover:bg-transparent"
					variant="ghost">
					+3
				</Button>
			</div>
		</div>
	);
}
