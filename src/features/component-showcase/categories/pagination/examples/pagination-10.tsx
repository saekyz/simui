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
import { usePageQuery } from '@/hooks/use-page-query';
import { cn } from '@/lib/utils';
import { ChevronFirstIcon, ChevronLastIcon } from 'lucide-react';
import { useState } from 'react';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pageSizes = [5, 10, 20, 50, 100];

export function Pagination10() {
	const { page: _pageQuery, pageLink } = usePageQuery();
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
					<Select value={String(itemsPerPage)} onValueChange={(value) => setItemsPerPage(Number(value))}>
						<SelectTrigger className="ml-auto w-fit" id="row-select">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{pageSizes.map((pageSize, index) => (
									<SelectItem key={pageSize} value={String(pageSize)}>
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
								<PaginationLink className={cn(computedPreviousClass)} {...pageLink(1)}>
									<Button size="icon" variant="ghost">
										<ChevronFirstIcon className="size-4" />
									</Button>
								</PaginationLink>
							</PaginationItem>
							<PaginationItem>
								<PaginationPrevious
									className={cn(computedPreviousClass)}
									{...pageLink(currentPage - 1)}
									iconOnly={true}
								/>
							</PaginationItem>
							<PaginationItem>
								<PaginationNext className={cn(computedNextClass)} iconOnly {...pageLink(currentPage + 1)} />
							</PaginationItem>
							<PaginationItem>
								<PaginationLink className={cn(computedNextClass)} {...pageLink(10)}>
									<Button size="icon" variant="ghost">
										<ChevronLastIcon className="size-4" />
									</Button>
								</PaginationLink>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</div>
			</div>
		</div>
	);
}
