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

const pages = [1, 2, 3, 4];

export function Pagination02() {
	const { page: _pageQuery, pageLink } = usePageQuery();
	const currentPage = _pageQuery ?? 1;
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
			<Pagination>
				<PaginationContent className="w-full justify-between">
					<PaginationItem>
						<PaginationPrevious className={cn(computedPreviousClass)} {...pageLink(currentPage - 1)} />
					</PaginationItem>
					<PaginationItem>
						<PaginationNext className={cn(computedNextClass)} {...pageLink(currentPage + 1)} />
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
