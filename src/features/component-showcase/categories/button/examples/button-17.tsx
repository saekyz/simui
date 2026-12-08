import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function Button17() {
	return (
		<div>
			<Button className="rounded-full pl-1" size="sm">
				<Avatar className="size-6">
					<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
					<AvatarFallback className="bg-primary text-primary-foreground">AC</AvatarFallback>
				</Avatar>{' '}
				@alancooper
			</Button>
		</div>
	);
}
