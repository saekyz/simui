import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import type { Table } from '@tanstack/react-table';
import { ChevronDownIcon, CirclePlusIcon, type LucideIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import type { Task, TaskPriority, TaskStatus } from '../services/tasks.models';
import { priorityIcon, statusIcon } from './task-icons';

const STATUSES: TaskStatus[] = ['Backlog', 'Todo', 'In Progress', 'Done', 'Canceled'];
const PRIORITIES: TaskPriority[] = ['Low', 'Medium', 'High', 'Critical'];

function FacetFilter<V extends string>({
	label,
	options,
	selected,
	icon,
	onToggle,
}: {
	label: string;
	options: V[];
	selected: V[];
	icon: (value: V) => LucideIcon;
	onToggle: (value: V) => void;
}) {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="outline" size="sm" className="border-dashed">
					<CirclePlusIcon className="mr-2 size-4" />
					{label}
					{selected.length ? (
						<>
							<div data-orientation="vertical" role="none" className="bg-border mx-2 h-4 w-px shrink-0" />
							<div className="flex gap-1">
								{selected.map((value) => (
									<span key={value} className="bg-secondary text-secondary-foreground rounded px-1 py-0.5 text-xs">
										{value}
									</span>
								))}
							</div>
						</>
					) : null}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-[200px] p-0" sideOffset={5} align="start">
				<Command>
					<CommandInput placeholder={label} />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup>
							{options.map((value) => {
								const Icon = icon(value);
								return (
									<CommandItem key={value} value={value} onSelect={() => onToggle(value)}>
										<Checkbox className="mr-2" checked={selected.includes(value)} tabIndex={-1} />
										<Icon className="text-muted-foreground mx-2 size-4" />
										{value}
									</CommandItem>
								);
							})}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}

export function TableActions({ table }: { table: Table<Task> }) {
	const [statusFilter, setStatusFilter] = useState<TaskStatus[]>([]);
	const [priorityFilter, setPriorityFilter] = useState<TaskPriority[]>([]);
	const hidableColumns = table.getAllColumns().filter((column) => column.getCanHide());

	function toggle<V>(current: V[], value: V): V[] {
		return current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
	}

	function statusSelected(status: TaskStatus): void {
		const next = toggle(statusFilter, status);
		setStatusFilter(next);
		table.getColumn('status')?.setFilterValue(next);
	}

	function prioritySelected(priority: TaskPriority): void {
		const next = toggle(priorityFilter, priority);
		setPriorityFilter(next);
		table.getColumn('priority')?.setFilterValue(next);
	}

	function resetFilters(): void {
		setPriorityFilter([]);
		setStatusFilter([]);
		table.resetColumnFilters();
	}

	return (
		<div className="block">
			<div className="wip-table-search flex flex-col justify-between gap-4 sm:flex-row">
				<div className="flex w-full flex-col justify-between gap-4 md:flex-row">
					<Input
						className="h-8 w-full md:w-80"
						placeholder="Filter tasks..."
						onChange={(event) => table.getColumn('title')?.setFilterValue(event.target.value)}
					/>
					<div className="flex flex-1 gap-2">
						<FacetFilter
							label="Status"
							options={STATUSES}
							selected={statusFilter}
							icon={statusIcon}
							onToggle={statusSelected}
						/>
						<FacetFilter
							label="Priority"
							options={PRIORITIES}
							selected={priorityFilter}
							icon={priorityIcon}
							onToggle={prioritySelected}
						/>
						{statusFilter.length || priorityFilter.length ? (
							<Button variant="ghost" size="sm" onClick={resetFilters}>
								Reset
								<XIcon className="ml-2 size-4" />
							</Button>
						) : null}
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="outline" size="sm" className="ml-auto">
									Columns
									<ChevronDownIcon className="ml-2 size-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent className="w-32" align="end">
								{hidableColumns.map((column) => (
									<DropdownMenuCheckboxItem
										key={column.id}
										className="capitalize"
										checked={column.getIsVisible()}
										onCheckedChange={(value) => column.toggleVisibility(!!value)}
										onSelect={(event) => event.preventDefault()}>
										{column.columnDef.id}
									</DropdownMenuCheckboxItem>
								))}
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</div>
			</div>
		</div>
	);
}
