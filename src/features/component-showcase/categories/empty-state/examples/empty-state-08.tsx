import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { cn } from '@/lib/utils';
import { PlusIcon } from 'lucide-react';

export function EmptyState08({ addAgent }: { addAgent?: (value: void) => void }) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia
						className="mb-3 w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_30%,black_70%,transparent)] py-2"
						aria-hidden="true">
						<div className="flex shrink-0 items-center gap-4">
							{[0, 1, 2].map((card, index) => (
								<div
									key={card}
									className={cn(
										'bg-card flex w-60 shrink-0 flex-col gap-3 rounded-xl border p-3 shadow-sm',
										card === 1 && 'opacity-60',
										card !== 1 && 'opacity-30',
									)}>
									<div className="flex items-center gap-2">
										<span className="bg-muted-foreground/15 size-8 shrink-0 rounded-full" />
										<div className="flex flex-col gap-1.5">
											<span className="bg-muted-foreground/15 h-2 w-12 rounded-sm" />
											<span className="bg-muted-foreground/10 h-1.5 w-20 rounded-sm" />
										</div>
									</div>
									<div className="flex flex-col gap-1.5">
										<span className="bg-muted-foreground/15 h-2 w-full rounded-full" />
										<span className="bg-muted-foreground/10 h-2 w-5/6 rounded-full" />
									</div>
									<div className="flex items-center justify-between border-t pt-2">
										<span className="bg-muted-foreground/10 h-1.5 w-24 rounded-full" />
										<div className="flex gap-1">
											<span className="bg-muted-foreground/15 size-4 rounded-sm" />
											<span className="bg-muted-foreground/15 size-4 rounded-sm" />
										</div>
									</div>
								</div>
							))}
						</div>
					</EmptyMedia>
					<EmptyTitle>Build your AI Workforce</EmptyTitle>
					<EmptyDescription className="max-w-88">
						Deploy specialized agents that work around the clock — from recruiting to compliance, each one built for a
						specific role.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button type="button" size="sm" onClick={() => addAgent?.()}>
						<PlusIcon className="size-4" aria-hidden="true" /> Add Agent
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
