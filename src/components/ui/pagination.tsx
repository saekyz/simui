import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react';
import { Slot } from 'radix-ui';
import * as React from 'react';
import { buttonVariants, type ButtonVariants } from './button';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './select';

export function Pagination({
	className,
	'aria-label': ariaLabel = 'pagination',
	...props
}: React.ComponentProps<'nav'>) {
	return (
		<nav
			role="navigation"
			aria-label={ariaLabel}
			data-slot="pagination"
			className={cn('mx-auto flex w-full justify-center', className)}
			{...props}
		/>
	);
}

export function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
	return <ul data-slot="pagination-content" className={cn('flex items-center gap-1', className)} {...props} />;
}

export function PaginationItem(props: React.ComponentProps<'li'>) {
	return <li data-slot="pagination-item" {...props} />;
}

export type PaginationLinkProps = {
	isActive?: boolean;
	size?: ButtonVariants['size'];
	asChild?: boolean;
} & React.ComponentProps<'a'>;

export function PaginationLink({ className, isActive, size = 'icon', asChild, ...props }: PaginationLinkProps) {
	const Comp = asChild ? Slot.Root : 'a';
	return (
		<Comp
			aria-current={isActive ? 'page' : undefined}
			data-slot="pagination-link"
			data-active={isActive}
			className={cn(
				'relative',
				buttonVariants({ variant: isActive ? 'outline' : 'ghost', size }),
				!props.href && 'cursor-pointer',
				className,
			)}
			{...props}
		/>
	);
}

export function PaginationPrevious({
	className,
	text = 'Previous',
	iconOnly = false,
	'aria-label': ariaLabel = 'Go to previous page',
	...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string; iconOnly?: boolean }) {
	return (
		<PaginationLink
			aria-label={ariaLabel}
			size={iconOnly ? 'icon' : 'default'}
			className={cn(!iconOnly && 'ps-2!', className)}
			{...props}>
			<ChevronLeft className="rtl:rotate-180" />
			<span className={iconOnly ? 'sr-only' : 'hidden sm:block'}>{text}</span>
		</PaginationLink>
	);
}

export function PaginationNext({
	className,
	text = 'Next',
	iconOnly = false,
	'aria-label': ariaLabel = 'Go to next page',
	...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string; iconOnly?: boolean }) {
	return (
		<PaginationLink
			aria-label={ariaLabel}
			size={iconOnly ? 'icon' : 'default'}
			className={cn(!iconOnly && 'pe-2!', className)}
			{...props}>
			<span className={iconOnly ? 'sr-only' : 'hidden sm:block'}>{text}</span>
			<ChevronRight className="rtl:rotate-180" />
		</PaginationLink>
	);
}

export function PaginationEllipsis({
	className,
	srOnlyText = 'More pages',
	...props
}: React.ComponentProps<'span'> & { srOnlyText?: string }) {
	return (
		<span
			aria-hidden
			data-slot="pagination-ellipsis"
			className={cn(
				"flex size-9 items-center justify-center [&_svg:not([class*='text-'])]:text-[length:--spacing(4)]",
				className,
			)}
			{...props}>
			<Ellipsis />
			<span className="sr-only">{srOnlyText}</span>
		</span>
	);
}

type Page = number | '...';

export function outOfBoundCorrection(totalItems: number, itemsPerPage: number, currentPage: number): number {
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	if (totalPages < currentPage && 0 < totalPages) return totalPages;
	if (currentPage < 1) return 1;
	return currentPage;
}

function calculatePageNumber(i: number, currentPage: number, paginationRange: number, totalPages: number) {
	const halfWay = Math.ceil(paginationRange / 2);
	if (i === paginationRange) return totalPages;
	if (i === 1) return i;
	if (paginationRange < totalPages) {
		if (totalPages - halfWay < currentPage) return totalPages - paginationRange + i;
		if (halfWay < currentPage) return currentPage - halfWay + i;
		return i;
	}
	return i;
}

/** Page labels with ellipses (algorithm from ngx-pagination, as used by Spartan). */
export function createPageArray(
	currentPage: number,
	itemsPerPage: number,
	totalItems: number,
	paginationRange: number,
): Page[] {
	const pages: Page[] = [];
	const totalPages = Math.max(Math.ceil(totalItems / itemsPerPage), 1);
	const halfWay = Math.ceil(paginationRange / 2);
	const isStart = currentPage <= halfWay;
	const isEnd = totalPages - halfWay < currentPage;
	const isMiddle = !isStart && !isEnd;
	const ellipsesNeeded = paginationRange < totalPages;
	for (let i = 1; i <= totalPages && i <= paginationRange; i++) {
		const pageNumber = calculatePageNumber(i, currentPage, paginationRange, totalPages);
		const openingEllipsesNeeded = i === 2 && (isMiddle || isEnd);
		const closingEllipsesNeeded = i === paginationRange - 1 && (isMiddle || isStart);
		pages.push(ellipsesNeeded && (openingEllipsesNeeded || closingEllipsesNeeded) ? '...' : pageNumber);
	}
	return pages;
}

export function NumberedPagination({
	currentPage,
	onCurrentPageChange,
	itemsPerPage,
	onItemsPerPageChange,
	totalItems,
	maxSize = 7,
	showEdges = true,
	pageSizes = [10, 20, 50, 100],
	totalItemsLabel = 'total items',
	pagesLabel = 'pages',
	nextLabel = 'Next',
	nextAriaLabel = 'Go to next page',
	previousLabel = 'Previous',
	previousAriaLabel = 'Go to previous page',
	className,
}: {
	currentPage: number;
	onCurrentPageChange: (page: number) => void;
	itemsPerPage: number;
	onItemsPerPageChange: (size: number) => void;
	totalItems: number;
	maxSize?: number;
	showEdges?: boolean;
	pageSizes?: number[];
	totalItemsLabel?: string;
	pagesLabel?: string;
	nextLabel?: string;
	nextAriaLabel?: string;
	previousLabel?: string;
	previousAriaLabel?: string;
	className?: string;
}) {
	const lastPage = totalItems < 1 ? 1 : Math.ceil(totalItems / itemsPerPage);
	const corrected = outOfBoundCorrection(totalItems, itemsPerPage, currentPage);
	React.useEffect(() => {
		if (corrected !== currentPage) onCurrentPageChange(corrected);
	}, [corrected, currentPage, onCurrentPageChange]);
	const pages = createPageArray(corrected, itemsPerPage, totalItems, maxSize);
	const sizes = pageSizes.includes(itemsPerPage) ? pageSizes : [...pageSizes, itemsPerPage].sort((a, b) => a - b);

	return (
		<div className={cn('flex items-center justify-between gap-2 px-4 py-2', className)}>
			<div className="text-muted-foreground flex items-center gap-1 text-sm text-nowrap">
				<b>{totalItems}</b> {totalItemsLabel} | <b>{lastPage}</b> {pagesLabel}
			</div>
			<Pagination>
				<PaginationContent>
					{showEdges && currentPage !== 1 && (
						<PaginationItem onClick={() => onCurrentPageChange(currentPage - 1)}>
							<PaginationPrevious aria-label={previousAriaLabel} text={previousLabel} />
						</PaginationItem>
					)}
					{pages.map((page, index) => (
						<PaginationItem key={`${page}-${index}`}>
							{page === '...' ? (
								<PaginationEllipsis />
							) : (
								<PaginationLink isActive={currentPage === page} onClick={() => onCurrentPageChange(page)}>
									{page}
								</PaginationLink>
							)}
						</PaginationItem>
					))}
					{showEdges && currentPage !== lastPage && (
						<PaginationItem onClick={() => onCurrentPageChange(currentPage + 1)}>
							<PaginationNext aria-label={nextAriaLabel} text={nextLabel} />
						</PaginationItem>
					)}
				</PaginationContent>
			</Pagination>
			<Select value={String(itemsPerPage)} onValueChange={(value) => onItemsPerPageChange(Number(value))}>
				<SelectTrigger className="ml-auto w-fit">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						{sizes.map((size) => (
							<SelectItem key={size} value={String(size)}>
								{size}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
		</div>
	);
}
