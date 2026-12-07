import { Button } from '@/components/ui/button';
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
import { Link } from 'react-router';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function Pagination11() {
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
		<div className="block w-full">
			<div className="flex items-center justify-between gap-3">
				<Pagination>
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
						<div className="flex items-center">
							<Select className="ml-auto" value={currentPage}>
								<SelectTrigger className="w-fit">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{pages.map((pageSize, index) => (
											<SelectItem key={pageSize} to="" value={pageSize}>
												<Link
													className="h-fit w-full"
													to="."
													queryParamsHandling="merge"
													queryParams={{ page: pageSize }}>
													Page {pageSize}
												</Link>
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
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
	);
}
