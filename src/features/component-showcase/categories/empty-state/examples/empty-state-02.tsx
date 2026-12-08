import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { PlusIcon, SearchIcon } from 'lucide-react';

export function EmptyState02({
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
					<EmptyMedia className="relative h-28 w-36" aria-hidden="true">
						<svg
							className="text-muted-foreground size-full"
							viewBox="0 0 180 140"
							fill="none"
							aria-hidden="true"
							focusable="false">
							<circle className="fill-muted/70" cx="90" cy="65" r="58" />
							<circle className="fill-muted" cx="17" cy="36" r="4" />
							<circle className="fill-muted" cx="160" cy="91" r="5" />
							<path className="fill-muted stroke-border" d="M28 52a6 6 0 0 1 6-6h41l12 12h57a6 6 0 0 1 6 6v51H28V52Z" />
							<rect
								className="fill-background stroke-border"
								x="46"
								y="32"
								width="76"
								height="72"
								rx="5"
								transform="rotate(-12 46 32)"
							/>
							<rect
								className="fill-background stroke-border"
								x="64"
								y="26"
								width="68"
								height="82"
								rx="5"
								transform="rotate(8 64 26)"
							/>
							<path
								className="stroke-border"
								d="m77 47 34 5m-36 7 34 5m-36 7 25 4"
								strokeWidth="3"
								strokeLinecap="round"
							/>
							<path
								className="fill-muted stroke-border"
								d="M23 76a6 6 0 0 1 6-6h49l10-10h66a6 6 0 0 1 6 7l-9 53a6 6 0 0 1-6 5H37a6 6 0 0 1-6-5l-8-44Z"
							/>
						</svg>
						<span className="bg-background absolute bottom-0 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-xl border shadow-sm">
							<SearchIcon className="size-6" aria-hidden="true" />
						</span>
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
