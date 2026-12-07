import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from '@/components/ui/command';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ChevronDownIcon, CirclePlusIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { createElement, useState } from 'react';

export function TableActions() {
	// TODO inject: private readonly _tableComponent = inject(TasksExample);
	const _table = _tableComponent.table;
	const _hidableColumns = _table.getAllColumns().filter((column) => column.getCanHide());
	const [_statusFilter, setStatusFilter] = useState<TaskStatus[]>([]);
	const [_statuses, setStatuses] = useState([
		'Backlog',
		'Todo',
		'In Progress',
		'Done',
		'Canceled',
	] satisfies TaskStatus[]);
	const [_statusState, setStatusState] = useState<'closed' | 'open'>('closed');
	const [_priorityFilter, setPriorityFilter] = useState<TaskPriority[]>([]);
	const [_priorities, setPriorities] = useState(['Low', 'Medium', 'High', 'Critical'] satisfies TaskPriority[]);
	const [_priorityState, setPriorityState] = useState<'closed' | 'open'>('closed');
	function taskFilterChange(event: React.SyntheticEvent) {
		_table.getColumn('title')?.setFilterValue((event.target as HTMLInputElement).value);
	}
	function isStatusSelected(status: TaskStatus): boolean {
		return _statusFilter.includes(status);
	}
	function statusStateChanged(state: 'open' | 'closed') {
		setStatusState(state);
	}
	function statusSelected(status: TaskStatus): void {
		const current = _statusFilter;
		const index = current.indexOf(status);
		if (index === -1) {
			setStatusFilter([...current, status]);
		} else {
			setStatusFilter(current.filter((s) => s !== status));
		}
		_table.getColumn('status')?.setFilterValue(_statusFilter);
	}
	function isPrioritySelected(priority: TaskPriority): boolean {
		return _priorityFilter.includes(priority);
	}
	function priorityStateChanged(state: 'open' | 'closed') {
		setPriorityState(state);
	}
	function prioritySelected(priority: TaskPriority): void {
		const current = _priorityFilter;
		const index = current.indexOf(priority);
		if (index === -1) {
			setPriorityFilter([...current, priority]);
		} else {
			setPriorityFilter(current.filter((p) => p !== priority));
		}
		_table.getColumn('priority')?.setFilterValue(_priorityFilter);
	}
	function resetFilters(): void {
		setPriorityFilter([]);
		setStatusFilter([]);
		_table.resetColumnFilters();
	}
	return (
		<div className="block">
			<div className="wip-table-search flex flex-col justify-between gap-4 sm:flex-row">
				<div className="flex w-full flex-col justify-between gap-4 md:flex-row">
					<Input
						className="h-8 w-full md:w-80"
						placeholder="Filter tasks..."
						onInput={(event) => taskFilterChange(event)}
					/>
					<div className="flex flex-1 gap-2">
						<Popover
							closeDelay="100"
							open={_statusState === 'open'}
							onOpenChange={(isOpen) => {
								const event = isOpen ? 'open' : 'closed';
								statusStateChanged(event);
							}}>
							<PopoverTrigger asChild>
								<Button className="border-dashed" variant="outline" size="sm">
									<CirclePlusIcon className="mr-2 size-4" /> Status{' '}
									{_statusFilter.length ? (
										<>
											<div className="bg-border mx-2 h-4 w-px shrink-0" data-orientation="vertical" role="none" />
											<div className="flex gap-1">
												{_statusFilter.map((status, index) => (
													<span
														key={status}
														className="bg-secondary text-secondary-foreground rounded px-1 py-0.5 text-xs">
														{status}
													</span>
												))}
											</div>
										</>
									) : null}
								</Button>
							</PopoverTrigger>
							<PopoverContent asChild>
								<Command className="w-[200px] p-0">
									<CommandInput placeholder="Status" />
									<CommandEmpty>
										<CommandEmpty>No results found.</CommandEmpty>
									</CommandEmpty>
									<CommandList>
										<CommandGroup>
											{_statuses.map((status, index) => (
												<button key={status} hlmCommandItem="" value={status} onSelected={() => statusSelected(status)}>
													<Checkbox className="mr-2" checked={isStatusSelected(status)} />
													{createElement(/* TODO pipe statusIcon */ statusIconPipe(status), {
														className: 'size-4 text-muted-foreground mx-2',
													})}{' '}
													{status}
												</button>
											))}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>
						<Popover
							closeDelay="100"
							open={_priorityState === 'open'}
							onOpenChange={(isOpen) => {
								const event = isOpen ? 'open' : 'closed';
								priorityStateChanged(event);
							}}>
							<PopoverTrigger asChild>
								<Button className="border-dashed" variant="outline" size="sm">
									<CirclePlusIcon className="mr-2 size-4" /> Priority{' '}
									{_priorityFilter.length ? (
										<>
											<div className="bg-border mx-2 h-4 w-[1px] shrink-0" data-orientation="vertical" role="none" />
											<div className="flex gap-1">
												{_priorityFilter.map((priority, index) => (
													<span
														key={priority}
														className="bg-secondary text-secondary-foreground rounded px-1 py-0.5 text-xs">
														{priority}
													</span>
												))}
											</div>
										</>
									) : null}
								</Button>
							</PopoverTrigger>
							<PopoverContent asChild>
								<Command className="w-[200px] p-0">
									<CommandInput placeholder="Priority" />
									<CommandEmpty>
										<CommandEmpty>No results found.</CommandEmpty>
									</CommandEmpty>
									<CommandList>
										<CommandGroup>
											{_priorities.map((priority, index) => (
												<button
													key={priority}
													hlmCommandItem=""
													value={priority}
													onSelected={() => prioritySelected(priority)}>
													<Checkbox className="mr-2" checked={isPrioritySelected(priority)} />
													{createElement(/* TODO pipe priorityIcon */ priorityIconPipe(priority), {
														className: 'size-4 text-muted-foreground mx-2',
													})}{' '}
													{priority}
												</button>
											))}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>
						{_statusFilter.length || _priorityFilter.length ? (
							<Button variant="ghost" size="sm" align="end" onClick={() => resetFilters()}>
								Reset <XIcon className="ml-2 size-4" />
							</Button>
						) : null}
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button className="ml-auto" variant="outline" size="sm">
									Columns <ChevronDownIcon className="ml-2 size-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent className="w-32" align="end">
								{_hidableColumns.map((column, index) => (
									<DropdownMenuCheckboxItem
										key={column.id}
										className="capitalize"
										checked={column.getIsVisible()}
										onSelect={() => column.toggleVisibility()}>
										{' '}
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
