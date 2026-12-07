import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { labelClass } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import {
	ChevronLeftIcon,
	ChevronRightIcon,
	ChevronsLeftIcon,
	ChevronsRightIcon,
	CogIcon,
	LayersIcon,
	LogOutIcon,
	UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const trackBy: TrackByFunction<Task> = (_: number, p: Task) => p.id;
const _availablePageSizes = [5, 10, 20, 10000];
const _columns: ColumnDef<Task>[] = [
	{
		accessorKey: 'select',
		id: 'select',
		header: () => flexRenderComponent(TableHeadSelection),
		cell: () => flexRenderComponent(TableRowSelection),
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: 'id',
		id: 'id',
		header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: '' } }),
		cell: (info) => info.getValue(),
	},
	{
		accessorKey: 'title',
		id: 'title',
		header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: '' } }),
		cell: () => flexRenderComponent(TitleCell),
	},
	{
		accessorKey: 'status',
		id: 'status',
		filterFn: 'arrIncludesSome',
		header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: '' } }),
		cell: () => flexRenderComponent(StatusIconCell),
	},
	{
		accessorKey: 'priority',
		id: 'priority',
		filterFn: 'arrIncludesSome',
		header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: '' } }),
		cell: () => flexRenderComponent(PriorityIconCell),
	},
	{
		id: 'action',
		enableHiding: false,
		cell: () => flexRenderComponent(ActionDropdown),
	},
];

export function TasksExample() {
	const [_pageSize, setPageSize] = useState(_availablePageSizes[1]);
	// TODO inject: private readonly _localStorageService = inject(TaskLocalStorageService);
	const [_visibility, setVisibility] = useState<VisibilityState>(DEFAULT_TASK_TABLE_COLUMNS);
	const [_columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [_sorting, setSorting] = useState<SortingState>([]);
	const [_pagination, setPagination] = useState<PaginationState>({
		pageSize: 10,
		pageIndex: 0,
	});
	const table = createAngularTable<Task>(() => ({
		data: TASK_DATA,
		columns: _columns,
		state: {
			columnFilters: _columnFilters,
			sorting: _sorting,
			pagination: _pagination,
			columnVisibility: _visibility,
		},
		onColumnVisibilityChange: (updater) => {
			typeof updater === 'function' ? setVisibility(updater) : setVisibility(updater);
			_localStorageService.saveTaskTableColumns(_visibility);
		},
		onColumnFiltersChange: (updater) => {
			typeof updater === 'function' ? setColumnFilters(updater) : setColumnFilters(updater);
		},
		onSortingChange: (updater) => {
			typeof updater === 'function' ? setSorting(updater) : setSorting(updater);
		},
		onPaginationChange: (updater) => {
			typeof updater === 'function' ? setPagination(updater) : setPagination(updater);
		},
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		initialState: {
			pagination: {
				pageSize: 10,
			},
		},
	}));
	useEffect(() => {
		// TODO constructor

		const cols = _localStorageService.getTaskTableColumns();
		setVisibility(cols as VisibilityState);
	}, []);
	return (
		<div className="flex h-full">
			<div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-lg border p-8 py-6">
				<div className="flex items-center justify-between">
					<div className="flex flex-col">
						<h2 className="text-2xl font-bold tracking-tight">Welcome back!</h2>
						<p className="text-muted-foreground">Here's a list of your tasks for this month!</p>
					</div>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Avatar className="grayscale">
								<AvatarImage src="/assets/avatars/phuong-tran-dong.jpg" alt="Phuong Tran Dong (SimUI's Author)" />
								<AvatarFallback className="bg-destructive text-white">PT</AvatarFallback>
							</Avatar>
						</DropdownMenuTrigger>
						<DropdownMenuContent className="min-w-56" align="end">
							<DropdownMenuItem className="flex flex-col gap-1 p-1">
								<p className="text-sm leading-none font-medium">Phuong Tran Dong</p>
								<p className="text-muted-foreground text-xs leading-none">trandongphuongtdp@gmail.com</p>
							</DropdownMenuItem>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuGroup>
									<DropdownMenuItem>
										<UserIcon className="size-4" />
										<span>Profile</span>
										<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
									</DropdownMenuItem>
									<DropdownMenuItem>
										<LayersIcon className="size-4" />
										<span>Billing</span>
										<DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
									</DropdownMenuItem>
									<DropdownMenuItem>
										<CogIcon className="size-4" />
										<span>Settings</span>
										<DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
									</DropdownMenuItem>
								</DropdownMenuGroup>
								<DropdownMenuSeparator />
								<DropdownMenuItem>
									<LogOutIcon className="size-4" />
									<span>Logout</span>
									<DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
								</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
				<spartan-table-actions table="table" />
				<div className="mb-auto rounded-md border">
					<Table>
						<TableHeader className="bg-background sticky top-0 z-10">
							{table.getHeaderGroups().map((headerGroup, index) => (
								<TableRow key={headerGroup.id}>
									{headerGroup.headers.map((header, index) => (
										<TableHead key={header.id} colSpan={header.colSpan}>
											{!header.isPlaceholder ? <div dangerouslySetInnerHTML={{ __html: headerText }} /> : null}
										</TableHead>
									))}
								</TableRow>
							))}
						</TableHeader>
						<TableBody className="w-full">
							{table.getRowModel().rows.length ? (
								table.getRowModel().rows.map((row, index) => (
									<TableRow key={row.id} key={row.id} data-state={row.getIsSelected() && 'selected'}>
										{row.getVisibleCells().map((cell, index) => (
											<TableCell key={index}>
												<div dangerouslySetInnerHTML={{ __html: cell }} />
											</TableCell>
										))}
									</TableRow>
								))
							) : (
								<TableRow>
									<TableCell className="h-24 text-center" colSpan={_columns.length}>
										No results.
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</div>
				<div className="flex flex-row justify-between sm:items-center">
					<span className="text-muted-foreground hidden items-center text-sm lg:inline-flex">
						{table.getSelectedRowModel().rows.length} of {table.getRowCount()} row(s) selected
					</span>
					<span className="text-muted-foreground inline-flex items-center text-sm lg:hidden">
						{table.getSelectedRowModel().rows.length}/{table.getRowCount()} selected
					</span>
					<div className="flex gap-4 sm:mt-0 md:gap-8">
						<div className="flex gap-2">
							<span className={cn(labelClass, 'hidden lg:inline-flex')}>Row per page:</span>
							<Select
								className="inline-block"
								ngModel={table.getState().pagination.pageSize}
								onValueChange={(event) => {
									table.setPageSize(event);
									table.resetPageIndex();
								}}>
								<SelectTrigger className="mr-1 inline-flex h-8 w-fit" size="sm">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{_availablePageSizes.map((size, index) => (
											<SelectItem key={size} value={size}>
												{size === 10000 ? 'All' : size}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
						<span className={cn(labelClass, 'hidden md:inline-flex')}>
							Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
						</span>
						<div className="flex space-x-1">
							<Button
								size="icon-sm"
								variant="outline"
								disabled={!table.getCanPreviousPage()}
								onClick={() => table.firstPage()}>
								<ChevronsLeftIcon className="size-4" />
							</Button>
							<Button
								size="icon-sm"
								variant="outline"
								disabled={!table.getCanPreviousPage()}
								onClick={() => table.previousPage()}>
								<ChevronLeftIcon className="size-4" />
							</Button>
							<Button
								size="icon-sm"
								variant="outline"
								disabled={!table.getCanNextPage()}
								onClick={() => table.nextPage()}>
								<ChevronRightIcon className="size-4" />
							</Button>
							<Button
								size="icon-sm"
								variant="outline"
								disabled={!table.getCanNextPage()}
								onClick={() => table.lastPage()}>
								<ChevronsRightIcon className="size-4" />
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
