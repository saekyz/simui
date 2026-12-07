import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function Pagination04() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const computedPreviousClass = navButtonClass(currentPage <= 1);
	const computedNextClass = navButtonClass(currentPage >= pages.length);
	function navButtonClass(isDisabled: boolean): string {
		return isDisabled ? 'opacity-50 select-none pointer-events-none' : '';
	}
	return (
		<div>
			<Pagination>
				<PaginationContent className="w-full gap-3">
					<PaginationItem>
						<PaginationPrevious
							className={cn(computedPreviousClass)}
							to="."
							queryParamsHandling="merge"
							queryParams={{ page: currentPage - 1 }}
							iconOnly={true}
						/>
					</PaginationItem>
					<PaginationItem>
						<p className="text-muted-foreground text-sm" aria-live="polite">
							Page <span className="text-foreground">{currentPage}</span> of{' '}
							<span className="text-foreground">{totalPages}</span>
						</p>
					</PaginationItem>
					<PaginationItem>
						<PaginationNext
							className={cn(computedNextClass)}
							to="."
							queryParamsHandling="merge"
							queryParams={{ page: currentPage + 1 }}
							iconOnly={true}
						/>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
