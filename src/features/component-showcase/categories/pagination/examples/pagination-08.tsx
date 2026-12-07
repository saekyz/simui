import { Button, buttonVariants } from '@/components/ui/button';
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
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

export function Pagination08() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const paginationRange = calculatePaginationRange(currentPage, totalPages, 5);
	const computedPreviousClass = (() => {
		const isDisabled = currentPage <= 1;
		return cn(
			isDisabled ? 'opacity-50 pointer-events-none' : '',
			buttonVariants({
				variant: 'outline',
				size: 'icon',
			}),
			'rounded-e-none',
		);
	})();
	const computedNextClass = (() => {
		const isDisabled = currentPage >= pages.length;
		return cn(
			isDisabled ? 'opacity-50 pointer-events-none' : '',
			buttonVariants({
				variant: 'outline',
				size: 'icon',
			}),
			'rounded-s-none',
		);
	})();
	function generatePageStyle(page: number): string {
		return cn('rounded-none shadow-none focus-visible:z-10', currentPage === page ? 'bg-accent ' : '');
	}
	function generateEllipsisStyle(): string {
		return cn(
			buttonVariants({
				variant: 'outline',
				size: 'icon',
			}),
			'rounded-none shadow-none focus-visible:z-10',
		);
	}
	return (
		<div className="w-full">
			<Pagination>
				<PaginationContent className="inline-flex gap-0 -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
					<PaginationItem className={cn(computedPreviousClass)}>
						<PaginationLink queryParamsHandling="merge" queryParams={{ page: currentPage - 1 }} asChild>
							<Link to=".">
								<Button className="rounded-e-none shadow-none" size="icon" variant="outline">
									<ChevronLeftIcon className="size-4" />
								</Button>
							</Link>
						</PaginationLink>
					</PaginationItem>
					{paginationRange.showLeftEllipsis ? (
						<PaginationItem className="[&:first-child>a]:rounded-s-md [&:last-child>a]:rounded-e-md">
							<PaginationEllipsis className={cn(generateEllipsisStyle())} />
						</PaginationItem>
					) : null}
					{paginationRange.pages.map((page, index) => (
						<PaginationItem key={page}>
							<PaginationLink queryParamsHandling="merge" queryParams={{ page: page }} asChild>
								<Link to=".">
									<Button
										className={cn(
											'rounded-none shadow-none focus-visible:z-10 ' + (currentPage === page ? 'bg-accent' : ''),
										)}
										size="icon"
										variant="outline">
										{page}
									</Button>
								</Link>
							</PaginationLink>
						</PaginationItem>
					))}
					{paginationRange.showRightEllipsis ? (
						<PaginationItem className="[&:first-child>a]:rounded-s-md [&:last-child>a]:rounded-e-md">
							<PaginationEllipsis className={cn(generateEllipsisStyle())} />
						</PaginationItem>
					) : null}
					<PaginationItem className={cn(computedNextClass)}>
						<PaginationLink queryParamsHandling="merge" queryParams={{ page: currentPage + 1 }} asChild>
							<Link to=".">
								<Button className="rounded-s-none shadow-none" size="icon" variant="outline">
									<ChevronRightIcon className="size-4" />
								</Button>
							</Link>
						</PaginationLink>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
