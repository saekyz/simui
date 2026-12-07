import { Button } from '@/components/ui/button';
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
import { ChevronFirstIcon, ChevronLastIcon } from 'lucide-react';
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

export function Pagination07() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const paginationRange = calculatePaginationRange(currentPage, totalPages, 5);
	const computedPreviousClass = navButtonClass(currentPage <= 1);
	const computedNextClass = navButtonClass(currentPage >= pages.length);
	function navButtonClass(isDisabled: boolean): string {
		return isDisabled ? 'opacity-50 select-none pointer-events-none' : '';
	}
	return (
		<div className="w-full">
			<Pagination>
				<PaginationContent>
					<PaginationItem className={cn(computedPreviousClass)}>
						<PaginationLink queryParamsHandling="merge" queryParams={{ page: 1 }} asChild>
							<Link to=".">
								<Button size="icon" variant="ghost">
									<ChevronFirstIcon className="size-4" />
								</Button>
							</Link>
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationPrevious
							className={cn(computedPreviousClass)}
							to="."
							queryParamsHandling="merge"
							queryParams={{ page: currentPage - 1 }}
							iconOnly={true}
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
							iconOnly="true"
							queryParams={{ page: currentPage + 1 }}
						/>
					</PaginationItem>
					<PaginationItem className={cn(computedNextClass)}>
						<PaginationLink queryParamsHandling="merge" queryParams={{ page: 10 }} asChild>
							<Link to=".">
								<Button size="icon" variant="ghost">
									<ChevronLastIcon className="size-4" />
								</Button>
							</Link>
						</PaginationLink>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
