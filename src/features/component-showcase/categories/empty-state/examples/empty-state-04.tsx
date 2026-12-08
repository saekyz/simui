import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { PlusIcon, UsersRoundIcon } from 'lucide-react';

export function EmptyState04({
	clearSearch,
	addUser,
}: {
	clearSearch?: (value: void) => void;
	addUser?: (value: void) => void;
}) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia className="relative isolate h-36 w-full max-w-88 overflow-hidden" aria-hidden="true">
						<div
							className="pointer-events-none absolute inset-x-0 top-0 flex h-48 items-center justify-center overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]"
							aria-hidden="true">
							<span className="border-border/60 absolute size-24 rounded-full border" />
							<span className="border-border/60 absolute size-40 rounded-full border" />
							<span className="border-border/60 absolute size-56 rounded-full border" />
							<span className="border-border/60 absolute size-72 rounded-full border" />
							<span className="border-border/60 absolute size-88 rounded-full border" />
						</div>
						<Avatar className="ring-background absolute top-6 left-[18%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/olivia-rhye.jpg" alt="" />
							<AvatarFallback>OR</AvatarFallback>
						</Avatar>
						<Avatar className="ring-background absolute top-10 right-[19%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/phoenix-baker.jpg" alt="" />
							<AvatarFallback>PB</AvatarFallback>
						</Avatar>
						<Avatar className="ring-background absolute top-20 left-[8%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/candice-wu.jpg" alt="" />
							<AvatarFallback>CW</AvatarFallback>
						</Avatar>
						<Avatar className="ring-background absolute top-24 right-[7%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/julia-philips.png" alt="" />
							<AvatarFallback>JP</AvatarFallback>
						</Avatar>
						<Avatar className="ring-background absolute top-24 left-[27%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/james-gouse.jpg" alt="" />
							<AvatarFallback>JG</AvatarFallback>
						</Avatar>
						<Avatar className="ring-background absolute top-20 right-[30%] ring-4" aria-hidden="true">
							<AvatarImage src="/assets/avatars/jessica-lambert.png" alt="" />
							<AvatarFallback>JL</AvatarFallback>
						</Avatar>
						<span className="bg-background absolute top-12 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-xl border shadow-xs">
							<UsersRoundIcon className="size-6" aria-hidden="true" />
						</span>
					</EmptyMedia>
					<EmptyTitle className="text-base">No users found</EmptyTitle>
					<EmptyDescription className="max-w-88">Your search did not match any users.</EmptyDescription>
				</EmptyHeader>
				<EmptyContent className="flex-row flex-wrap justify-center gap-3">
					<Button type="button" variant="outline" size="sm" onClick={() => clearSearch?.()}>
						Clear search
					</Button>
					<Button type="button" size="sm" onClick={() => addUser?.()}>
						<PlusIcon className="size-4" aria-hidden="true" /> Add user
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
