import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { cn } from '@/lib/utils';
import { BellIcon, EllipsisVerticalIcon, RefreshCwIcon } from 'lucide-react';

const avatars = [
	{ src: '/assets/avatars/olivia-rhye.jpg', top: 10, left: 10 },
	{ src: '/assets/avatars/phoenix-baker.jpg', top: 18, left: 85 },
	{ src: '/assets/avatars/candice-wu.jpg', top: 47, left: 3 },
	{ src: '/assets/avatars/julia-philips.png', top: 43, left: 90 },
	{ src: '/assets/avatars/james-gouse.jpg', top: 76, left: 9 },
	{ src: '/assets/avatars/jessica-lambert.png', top: 79, left: 83 },
] as const;

export function EmptyState09({
	notifyMe,
	refresh,
}: {
	notifyMe?: (value: void) => void;
	refresh?: (value: void) => void;
}) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia className="relative isolate h-64 w-full max-w-96 overflow-hidden" aria-hidden="true">
						{avatars.map((avatar, index) => (
							<img
								key={avatar.src}
								className="absolute size-6 rounded-md object-cover opacity-40 grayscale"
								alt=""
								width="24"
								height="24"
								src={avatar.src}
								style={{ top: `${avatar.top}%`, left: `${avatar.left}%` }}
							/>
						))}
						<div className="relative flex w-64 max-w-[70%] flex-col gap-3">
							{[0, 1, 2].map((card, index) => (
								<div
									key={card}
									className={cn(
										'rounded-[12px] p-0.5',
										card === 1 && 'bg-primary',
										card === 1 && 'shadow-sm',
										card !== 1 && 'opacity-50',
									)}>
									<div className="bg-background flex items-center gap-3 rounded-lg border p-2.5">
										<span className="bg-muted-foreground/15 size-8 shrink-0 rounded-full" />
										<div className="flex min-w-0 flex-1 flex-col gap-1.5">
											<span className="bg-muted-foreground/20 h-2 w-5/6 rounded-sm" />
											<span className="bg-muted-foreground/10 h-2 w-2/3 rounded-sm" />
										</div>
										<EllipsisVerticalIcon className="text-muted-foreground/25 size-3 self-start" />
									</div>
								</div>
							))}
						</div>
					</EmptyMedia>
					<EmptyTitle>Syncing customers</EmptyTitle>
					<EmptyDescription className="max-w-88">
						Hang tight! We’re still hooking up your userbase. Please check back in a few minutes.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent className="flex-row flex-wrap justify-center gap-3">
					<Button type="button" size="sm" variant="outline" onClick={() => notifyMe?.()}>
						<BellIcon className="size-4" aria-hidden="true" /> Notify me
					</Button>
					<Button type="button" size="sm" variant="outline" onClick={() => refresh?.()}>
						<RefreshCwIcon className="size-4" aria-hidden="true" /> Refresh page
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
