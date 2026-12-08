import { buttonVariants } from '@/components/ui/button';
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import { usePageQuery } from '@/hooks/use-page-query';
import { cn } from '@/lib/utils';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function Pagination05() {
	const { page: _pageQuery, pageLink } = usePageQuery();
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const computedPreviousClass = navButtonClass(currentPage <= 1);
	const computedNextClass = navButtonClass(currentPage >= pages.length);
	function navButtonClass(isDisabled: boolean): string {
		return cn(
			buttonVariants({
				variant: 'outline',
			}),
			isDisabled && 'opacity-50 select-none pointer-events-none',
		);
	}
	return (
		<div className="w-full">
			<div className="flex items-center justify-between gap-3">
				<p className="text-muted-foreground grow text-sm" aria-live="polite">
					Page <span className="text-foreground">{currentPage}</span> of{' '}
					<span className="text-foreground">{totalPages}</span>
				</p>
				<Pagination className="w-auto">
					<PaginationContent className="gap-3">
						<PaginationItem />
						<PaginationItem>
							<PaginationPrevious className={cn(computedPreviousClass)} {...pageLink(currentPage - 1)} />
						</PaginationItem>
						<PaginationItem>
							<PaginationNext className={cn(computedNextClass)} {...pageLink(currentPage + 1)} />
						</PaginationItem>
					</PaginationContent>
				</Pagination>
			</div>
		</div>
	);
}
