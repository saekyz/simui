import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import { Link } from 'react-router';

interface PaginationReturn {
	pages: number[];
	showLeftEllipsis: boolean;
	showRightEllipsis: boolean;
}

function calculatePaginationRange(
	currentPage: number,
	totalPages: number,
	paginationItemsToDisplay: number,
): PaginationReturn {
	const showLeftEllipsis = currentPage - 1 > paginationItemsToDisplay / 2;
	const showRightEllipsis = totalPages - currentPage + 1 > paginationItemsToDisplay / 2;

	function calculatePaginationRange(): number[] {
		if (totalPages <= paginationItemsToDisplay) {
			return Array.from({ length: totalPages }, (_, i) => i + 1);
		}

		const halfDisplay = Math.floor(paginationItemsToDisplay / 2);
		const initialRange = {
			end: currentPage + halfDisplay,
			start: currentPage - halfDisplay,
		};

		const adjustedRange = {
			end: Math.min(totalPages, initialRange.end),
			start: Math.max(1, initialRange.start),
		};

		if (adjustedRange.start === 1) {
			adjustedRange.end = paginationItemsToDisplay;
		}
		if (adjustedRange.end === totalPages) {
			adjustedRange.start = totalPages - paginationItemsToDisplay + 1;
		}

		if (showLeftEllipsis) adjustedRange.start++;
		if (showRightEllipsis) adjustedRange.end--;

		return Array.from({ length: adjustedRange.end - adjustedRange.start + 1 }, (_, i) => adjustedRange.start + i);
	}

	const pages = calculatePaginationRange();

	return {
		pages,
		showLeftEllipsis,
		showRightEllipsis,
	};
}
const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pageSizes = [5, 10, 20, 50, 100];

export function Pagination12() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const computedPreviousClass = navButtonClass(currentPage <= 1);
	const computedNextClass = navButtonClass(currentPage >= pages.length);
	const paginationRange = calculatePaginationRange(currentPage, totalPages, 5);
	function navButtonClass(isDisabled: boolean): string {
		return isDisabled ? 'opacity-50 select-none pointer-events-none' : '';
	}
	return (
		<div className="block w-full">
			<div className="flex items-center justify-between gap-3">
				<div className="grow">
					<Pagination>
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious
									className={cn(computedPreviousClass)}
									to="."
									queryParamsHandling="merge"
									iconOnly={true}
									queryParams={{ page: currentPage - 1 }}
								/>
							</PaginationItem>
							{paginationRange.showLeftEllipsis ? (
								<PaginationItem>
									<PaginationEllipsis />
								</PaginationItem>
							) : null}
							{paginationRange.pages.map((page, index) => (
								<PaginationItem key={page}>
									<PaginationLink
										queryParamsHandling="merge"
										isActive={currentPage === page}
										queryParams={{ page: page }}
										asChild>
										<Link to=".">{page}</Link>
									</PaginationLink>
								</PaginationItem>
							))}
							{paginationRange.showRightEllipsis ? (
								<PaginationItem>
									<PaginationEllipsis />
								</PaginationItem>
							) : null}
							<PaginationItem>
								<PaginationNext
									className={cn(computedNextClass)}
									to="."
									queryParamsHandling="merge"
									iconOnly={true}
									queryParams={{ page: currentPage + 1 }}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</div>
				<div className="flex items-center gap-3">
					<Label htmlFor="page-input">Go to page:</Label>
					<Input className="w-14" id="page-input" type="number" min={1} max={totalPages} value={currentPage} />
				</div>
			</div>
		</div>
	);
}
