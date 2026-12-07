import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MinusIcon } from 'lucide-react';

export function Avatar07() {
	return (
		<div>
			<div className="relative">
				<Avatar className="border-border/50 size-10 border">
					<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
					<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
				</Avatar>
				<div className="border-background absolute top-7 right-0 flex size-3 items-center justify-center rounded-full border bg-red-500">
					<MinusIcon className="text-[10px] text-white" />
				</div>
			</div>
		</div>
	);
}
