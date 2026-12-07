import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from 'lucide-react';

export function Button18() {
	return (
		<div>
			<Button className="rounded-full pl-1!" variant="ghost" size="sm">
				<Avatar className="size-6">
					<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
					<AvatarFallback className="bg-primary text-primary-foreground">AC</AvatarFallback>
				</Avatar>
				<ChevronDownIcon />
			</Button>
		</div>
	);
}
