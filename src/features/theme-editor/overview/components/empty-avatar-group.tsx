import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { PlusIcon } from 'lucide-react';

export function EmptyAvatarGroup() {
	return (
		<div>
			<Empty className="border border-dashed">
				<EmptyHeader>
					<EmptyMedia>
						<div className="[&>[data-slot=avatar]]:ring-background flex -space-x-2 [&>[data-slot=avatar]]:size-12 [&>[data-slot=avatar]]:ring-2 [&>[data-slot=avatar]]:grayscale">
							<Avatar className="size-12">
								<AvatarImage src="/assets/backgrounds/bg-01.jpg" alt="avatar 1" />
								<AvatarFallback className="bg-[#FD005B] text-white">A1</AvatarFallback>
							</Avatar>
							<Avatar className="size-12">
								<AvatarImage src="/assets/backgrounds/bg-02.jpg" alt="avatar 2" />
								<AvatarFallback className="bg-[#FD005B] text-white">A2</AvatarFallback>
							</Avatar>
							<Avatar className="size-12">
								<AvatarImage src="/assets/backgrounds/bg-03.jpg" alt="avatar 3" />
								<AvatarFallback className="bg-[#FD005B] text-white">A3</AvatarFallback>
							</Avatar>
						</div>
					</EmptyMedia>
					<EmptyTitle>No Team Members</EmptyTitle>
					<EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button size="sm">
						<PlusIcon className="size-6" /> Invite Members
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
