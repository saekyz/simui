import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { PlusIcon } from 'lucide-react';

export function EmptyState03({
	clearSearch,
	createProject,
}: {
	clearSearch?: (value: void) => void;
	createProject?: (value: void) => void;
}) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia className="bg-muted/60 size-20 rounded-full" aria-hidden="true">
						<svg
							className="text-muted-foreground h-14 w-16"
							viewBox="0 0 64 56"
							fill="none"
							aria-hidden="true"
							focusable="false">
							<path className="fill-muted stroke-border" d="M5 12a4 4 0 0 1 4-4h17l7 7h22a4 4 0 0 1 4 4v27H5V12Z" />
							<path className="fill-background stroke-border" d="M15 5h31a3 3 0 0 1 3 3v27H15V5Z" />
							<path className="stroke-border" d="M22 13h20m-20 6h14" strokeWidth="2" strokeLinecap="round" />
							<path
								className="fill-muted stroke-border"
								d="M3 25a4 4 0 0 1 4-4h22l6-5h23a4 4 0 0 1 4 5l-6 27a4 4 0 0 1-4 3H12a4 4 0 0 1-4-3L3 25Z"
							/>
						</svg>
					</EmptyMedia>
					<EmptyTitle className="text-base">No projects found</EmptyTitle>
					<EmptyDescription className="max-w-88">
						Your search “Landing page design” did not match any projects. Please try again.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent className="flex-row flex-wrap justify-center gap-3">
					<Button type="button" variant="outline" size="sm" onClick={() => clearSearch?.()}>
						Clear search
					</Button>
					<Button type="button" size="sm" onClick={() => createProject?.()}>
						<PlusIcon className="size-4" aria-hidden="true" /> New project
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
