import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ChevronFirstIcon, ChevronLastIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pageSizes = [5, 10, 20, 50, 100];

export function Pagination10() {
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO toSignal: private readonly _pageQuery = toSignal( this._route.queryParamMap.pipe( map((params) => { const pageQuery = params.get('page'); return pageQuery ? numberAttribute(pageQuery, 1) : undefined; }), ), );
	const [itemsPerPage, setItemsPerPage] = useState(pageSizes[1]);
	const currentPage = _pageQuery ?? 1;
	const totalPages = pages.length;
	const computedPreviousClass = navButtonClass(currentPage <= 1);
	const computedNextClass = navButtonClass(currentPage >= pages.length);
	function navButtonClass(isDisabled: boolean): string {
		return isDisabled ? 'opacity-50 select-none pointer-events-none' : '';
	}
	return (
		<div className="block w-full">
			<div className="flex items-center justify-between gap-3">
				<div className="flex items-center gap-3">
					<Label htmlFor="row-select">Rows per page</Label>
					<Select className="ml-auto" value={itemsPerPage} onValueChange={setItemsPerPage}>
						<SelectTrigger className="w-fit" id="row-select">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{pageSizes.map((pageSize, index) => (
									<SelectItem key={pageSize} value={pageSize}>
										{pageSize}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</div>
				<p className="text-muted-foreground flex w-fit justify-end gap-1 text-sm whitespace-nowrap" aria-live="polite">
					<span className="text-foreground">1-25</span>
					<span>of</span>
					<span className="text-foreground">100</span>
				</p>
				<div className="w-fit">
					<Pagination className="mx-0 w-fit">
						<PaginationContent>
							<PaginationItem>
								<PaginationLink
									className={cn(computedPreviousClass)}
									queryParamsHandling="merge"
									queryParams={{ page: 1 }}
									asChild>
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
							<PaginationItem>
								<PaginationNext
									className={cn(computedNextClass)}
									to="."
									queryParamsHandling="merge"
									iconOnly="true"
									queryParams={{ page: currentPage + 1 }}
								/>
							</PaginationItem>
							<PaginationItem>
								<PaginationLink
									className={cn(computedNextClass)}
									queryParamsHandling="merge"
									queryParams={{ page: 10 }}
									asChild>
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
			</div>
		</div>
	);
}
