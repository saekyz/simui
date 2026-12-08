import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserIcon } from 'lucide-react';

export function Avatar03() {
	return (
		<div>
			<Avatar className="border-border/50 size-10 border">
				<AvatarFallback className="bg-muted text-muted-foreground">
					<UserIcon className="size-6" />
				</AvatarFallback>
			</Avatar>
		</div>
	);
}
