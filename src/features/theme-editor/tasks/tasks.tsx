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
	type ColumnDef,
	type ColumnFiltersState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	type PaginationState,
	type SortingState,
	useReactTable,
	type VisibilityState,
} from '@tanstack/react-table';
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
import { useState } from 'react';
import {
	ActionDropdown,
	PriorityIconCell,
	StatusIconCell,
	TableHeadSelection,
	TableHeadSortButton,
	TableRowSelection,
	TitleCell,
} from './components/cells';
import { TableActions } from './components/table-actions';
import { taskLocalStorageService } from './services/task-local-storage.service';
import { type Task, TASK_DATA } from './services/tasks.models';

const _availablePageSizes = [5, 10, 20, 10000];
const _columns: ColumnDef<Task>[] = [
	{
		accessorKey: 'select',
		id: 'select',
		header: TableHeadSelection,
		cell: TableRowSelection,
		enableSorting: false,
		enableHiding: false,
	},
	{ accessorKey: 'id', id: 'id', header: TableHeadSortButton, cell: (info) => info.getValue() as string },
	{ accessorKey: 'title', id: 'title', header: TableHeadSortButton, cell: TitleCell },
	{
		accessorKey: 'status',
		id: 'status',
		filterFn: 'arrIncludesSome',
		header: TableHeadSortButton,
		cell: StatusIconCell,
	},
	{
		accessorKey: 'priority',
		id: 'priority',
		filterFn: 'arrIncludesSome',
		header: TableHeadSortButton,
		cell: PriorityIconCell,
	},
	{ id: 'action', enableHiding: false, cell: ActionDropdown },
];

export function TasksExample() {
	const [visibility, setVisibility] = useState<VisibilityState>(() => taskLocalStorageService.getTaskTableColumns());
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [sorting, setSorting] = useState<SortingState>([]);
	const [pagination, setPagination] = useState<PaginationState>({ pageSize: 10, pageIndex: 0 });
	const table = useReactTable<Task>({
		data: TASK_DATA,
		columns: _columns,
		state: { columnFilters, sorting, pagination, columnVisibility: visibility },
		onColumnVisibilityChange: (updater) => {
			setVisibility((prev) => {
				const next = typeof updater === 'function' ? updater(prev) : updater;
				taskLocalStorageService.saveTaskTableColumns(next);
				return next;
			});
		},
		onColumnFiltersChange: setColumnFilters,
		onSortingChange: setSorting,
		onPaginationChange: setPagination,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
	});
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
				<TableActions table={table} />
				<Table containerClassName="mb-auto rounded-md border">
					<TableHeader className="bg-background sticky top-0 z-10">
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<TableHead key={header.id} colSpan={header.colSpan}>
										{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody className="w-full">
						{table.getRowModel().rows.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
								value={String(table.getState().pagination.pageSize)}
								onValueChange={(value) => {
									table.setPageSize(Number(value));
									table.resetPageIndex();
								}}>
								<SelectTrigger className="mr-1 inline-flex h-8 w-fit" size="sm">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{_availablePageSizes.map((size) => (
											<SelectItem key={size} value={String(size)}>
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
