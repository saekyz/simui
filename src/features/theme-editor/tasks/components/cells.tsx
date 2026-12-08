import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { CellContext, HeaderContext } from '@tanstack/react-table';
import { ArrowUpDownIcon, ChevronRightIcon, EllipsisIcon } from 'lucide-react';
import type { Task } from '../services/tasks.models';
import { priorityIcon, statusIcon } from './task-icons';

export function TableHeadSelection<T>({ table }: HeaderContext<T, unknown>) {
	return (
		<div className="flex" aria-label="Select all">
			<Checkbox
				checked={table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false}
				onCheckedChange={() => table.toggleAllRowsSelected()}
			/>
		</div>
	);
}

export function TableRowSelection<T>({ row }: CellContext<T, unknown>) {
	return (
		<div className="flex" aria-label="Select Row">
			<Checkbox checked={row.getIsSelected()} onCheckedChange={(checked) => row.toggleSelected(checked === true)} />
		</div>
	);
}

export function TableHeadSortButton<T>({ column }: HeaderContext<T, unknown>) {
	return (
		<Button
			size="sm"
			variant="ghost"
			className="capitalize"
			onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
			{column.id}
			<ArrowUpDownIcon className="size-4" />
		</Button>
	);
}

export function TitleCell({ row }: CellContext<Task, unknown>) {
	const element = row.original;
	return (
		<span>
			<div className="text-foreground inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold">
				{element.type}
			</div>{' '}
			{element.title}
		</span>
	);
}

export function StatusIconCell({ row }: CellContext<Task, unknown>) {
	const element = row.original;
	const Icon = statusIcon(element.status);
	return (
		<div className="flex items-center">
			<Icon className="text-muted-foreground mr-2 size-4" />
			{element.status}
		</div>
	);
}

export function PriorityIconCell({ row }: CellContext<Task, unknown>) {
	const element = row.original;
	const Icon = priorityIcon(element.priority);
	return (
		<div className="flex items-center">
			<Icon className="text-muted-foreground mr-2 size-4" />
			{element.priority}
		</div>
	);
}

export function ActionDropdown({ row }: CellContext<Task, unknown>) {
	const element = row.original;
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" className="h-6 w-6 p-0.5">
					<EllipsisIcon className="size-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuLabel>Actions</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem>Edit</DropdownMenuItem>
					<DropdownMenuItem>Make a copy</DropdownMenuItem>
					<DropdownMenuItem>Favorite</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuSub>
						<DropdownMenuSubTrigger>
							Labels
							<ChevronRightIcon className="ml-auto size-4" />
						</DropdownMenuSubTrigger>
						<DropdownMenuSubContent>
							<DropdownMenuRadioGroup value={element.type}>
								<DropdownMenuRadioItem value="Bug">Bug</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Feature">Feature</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="Documentation">Documentation</DropdownMenuRadioItem>
							</DropdownMenuRadioGroup>
						</DropdownMenuSubContent>
					</DropdownMenuSub>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem>
						Delete
						<span className="ml-auto text-xs tracking-widest opacity-60">⌘⌫</span>
					</DropdownMenuItem>
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
