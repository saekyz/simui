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
import { usePageQuery } from '@/hooks/use-page-query';
import { cn } from '@/lib/utils';
import { ChevronFirstIcon, ChevronLastIcon } from 'lucide-react';

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function Pagination11() {
	const { page: _pageQuery, pageLink, setPage } = usePageQuery();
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
						<div className="flex items-center">
							<Select value={String(currentPage)} onValueChange={(value) => setPage(Number(value))}>
								<SelectTrigger className="w-fit">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{pages.map((pageSize, index) => (
											<SelectItem key={pageSize} value={String(pageSize)}>
												Page {pageSize}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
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
	);
}
