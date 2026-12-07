import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { LinkIcon, PlusIcon, UsersRoundIcon } from 'lucide-react';

export function EmptyState05({
	createLink,
	addUser,
}: {
	createLink?: (value: void) => void;
	addUser?: (value: void) => void;
}) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia
						className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] py-2"
						aria-hidden="true">
						<div className="flex items-center justify-center gap-3">
							<div className="flex items-center gap-3">
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/olivia-rhye.jpg" alt="" />
									<AvatarFallback>OR</AvatarFallback>
								</Avatar>
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/phoenix-baker.jpg" alt="" />
									<AvatarFallback>PB</AvatarFallback>
								</Avatar>
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/candice-wu.jpg" alt="" />
									<AvatarFallback>CW</AvatarFallback>
								</Avatar>
							</div>
							<span className="bg-background flex size-12 shrink-0 items-center justify-center rounded-xl border shadow-xs">
								<UsersRoundIcon className="size-6" aria-hidden="true" />
							</span>
							<div className="flex items-center gap-3">
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/julia-philips.png" alt="" />
									<AvatarFallback>JP</AvatarFallback>
								</Avatar>
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/james-gouse.jpg" alt="" />
									<AvatarFallback>JG</AvatarFallback>
								</Avatar>
								<Avatar className="ring-background ring-4" aria-hidden="true">
									<AvatarImage src="/assets/avatars/jessica-lambert.png" alt="" />
									<AvatarFallback>JL</AvatarFallback>
								</Avatar>
							</div>
						</div>
					</EmptyMedia>
					<EmptyTitle className="text-base">Invite your first user</EmptyTitle>
					<EmptyDescription className="max-w-88">Add your team members and external users.</EmptyDescription>
				</EmptyHeader>
				<EmptyContent className="flex-row flex-wrap justify-center gap-3">
					<Button type="button" variant="outline" size="sm" onClick={() => createLink?.()}>
						<LinkIcon className="size-4" aria-hidden="true" /> Create link
					</Button>
					<Button type="button" size="sm" onClick={() => addUser?.()}>
						<PlusIcon className="size-4" aria-hidden="true" /> Add user
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
