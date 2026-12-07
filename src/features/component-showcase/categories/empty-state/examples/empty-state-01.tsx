import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { PlusIcon, SearchIcon } from 'lucide-react';

export function EmptyState01({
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
					<EmptyMedia className="border shadow-xs" variant="icon" aria-hidden="true">
						<SearchIcon className="size-6" aria-hidden="true" />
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
