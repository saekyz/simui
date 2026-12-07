import { ChromeIcon, FigmaIcon, GithubIcon, GitlabIcon, SlackIcon, TrelloIcon } from '@/components/icons/brand-icons';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { CommandIcon, PlusIcon } from 'lucide-react';
import { createElement } from 'react';

const iconRows = [
	[FigmaIcon, GithubIcon, SlackIcon, CommandIcon, ChromeIcon, TrelloIcon, GitlabIcon],
	[CommandIcon, ChromeIcon, TrelloIcon, GitlabIcon, FigmaIcon, GithubIcon, SlackIcon],
] as const;

export function EmptyState06({
	clearSearch,
	addIntegration,
}: {
	clearSearch?: (value: void) => void;
	addIntegration?: (value: void) => void;
}) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia
						className="w-full flex-col gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)] py-1"
						aria-hidden="true">
						{iconRows.map((row, index) => (
							<div key={index} className="flex items-center justify-center gap-3">
								{row.map((icon, index) => (
									<span
										key={index}
										className="bg-background text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-xl border shadow-xs">
										{createElement(icon, { className: 'size-6' })}
									</span>
								))}
							</div>
						))}
					</EmptyMedia>
					<EmptyTitle className="text-base">Sorry, no results!</EmptyTitle>
					<EmptyDescription className="max-w-88">
						We couldn’t find any apps or commands. Please try again or browse all apps.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent className="flex-row flex-wrap justify-center gap-3">
					<Button type="button" variant="outline" size="sm" onClick={() => clearSearch?.()}>
						Clear search
					</Button>
					<Button type="button" size="sm" onClick={() => addIntegration?.()}>
						<PlusIcon className="size-4" aria-hidden="true" /> Integration
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
