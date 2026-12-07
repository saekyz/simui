import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useState } from 'react';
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

export function Pagination09() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const [itemsPerPage, setItemsPerPage] = useState(pageSizes[1]);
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
				<p className="text-muted-foreground flex-1 text-sm whitespace-nowrap" aria-live="polite">
					Page <span className="text-foreground">{currentPage}</span> of{' '}
					<span className="text-foreground">{totalPages}</span>
				</p>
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
				<div className="flex flex-1 justify-end">
					<Select className="ml-auto" value={itemsPerPage} onValueChange={setItemsPerPage}>
						<SelectTrigger className="w-fit">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{pageSizes.map((pageSize, index) => (
									<SelectItem key={pageSize} value={pageSize}>
										{pageSize} / page
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
