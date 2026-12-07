import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	ArchiveIcon,
	ArrowLeftIcon,
	CalendarPlusIcon,
	ChevronRightIcon,
	ClockIcon,
	EllipsisIcon,
	ListFilterPlusIcon,
	MailCheckIcon,
	TagIcon,
	TrashIcon,
} from 'lucide-react';
import { useState } from 'react';

export function ButtonGroupDemo() {
	const [label, setLabel] = useState('personal');
	return (
		<div>
			<ButtonGroup>
				<ButtonGroup>
					<Button variant="outline" size="icon-sm" aria-label="Go Back">
						<ArrowLeftIcon />
					</Button>
				</ButtonGroup>
				<ButtonGroup>
					<Button variant="outline" size="sm">
						Archive
					</Button>
					<Button variant="outline" size="sm">
						Report
					</Button>
				</ButtonGroup>
				<ButtonGroup>
					<Button variant="outline" size="sm">
						Snooze
					</Button>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="outline" size="sm">
								<EllipsisIcon />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent className="w-56" align="end">
							<DropdownMenuGroup>
								<DropdownMenuItem>
									<MailCheckIcon className="size-4" />
									<span>Mark as Read</span>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<ArchiveIcon className="size-4" />
									<span>Archive</span>
								</DropdownMenuItem>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem>
									<ClockIcon className="size-4" />
									<span>Snooze</span>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<CalendarPlusIcon className="size-4" />
									<span>Add to Calendar</span>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<ListFilterPlusIcon className="size-4" />
									<span>Add to List</span>
								</DropdownMenuItem>
								<DropdownMenuSub>
									<DropdownMenuSubTrigger className="flex justify-between">
										<div className="flex items-center gap-2">
											<TagIcon className="size-4" />
											<span>Label as...</span>
										</div>
										<ChevronRightIcon className="size-4" />
									</DropdownMenuSubTrigger>
									<DropdownMenuSubContent className="w-40">
										<DropdownMenuRadioItem checked={label === 'personal'} onClick={() => setLabel('personal')}>
											<span>Personal</span>
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem checked={label === 'work'} onClick={() => setLabel('work')}>
											<span>Work</span>
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem checked={label === 'other'} onClick={() => setLabel('other')}>
											<span>Other</span>
										</DropdownMenuRadioItem>
									</DropdownMenuSubContent>
								</DropdownMenuSub>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem
									className="hover:bg-destructive/10 dark:hover:bg-destructive/40"
									variant="destructive">
									<TrashIcon className="!text-destructive size-4" />
									<span>Delete</span>
								</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</ButtonGroup>
			</ButtonGroup>
		</div>
	);
}
