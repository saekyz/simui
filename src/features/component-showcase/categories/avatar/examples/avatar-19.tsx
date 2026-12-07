import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';

export function Avatar19() {
	return (
		<div>
			<div className="flex gap-2">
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
				<Button
					className="bg-background text-muted-foreground hover:border-muted-foreground/60 flex size-10 items-center justify-center rounded-full border border-dashed"
					variant="link"
					size="icon">
					<PlusIcon className="size-6" />
				</Button>
			</div>
		</div>
	);
}
