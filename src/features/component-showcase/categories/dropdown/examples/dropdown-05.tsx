import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BoltIcon, ChevronDownIcon, CopyPlusIcon, FileIcon, Layers2Icon, TrashIcon } from 'lucide-react';

export function Dropdown05() {
	return (
		<div>
			<div className="flex w-50 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Labeled grouped items</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-50" align="center">
						<DropdownMenuGroup>
							<DropdownMenuLabel className="text-muted-foreground text-xs font-normal">Quick action</DropdownMenuLabel>
							<DropdownMenuItem>
								<CopyPlusIcon className="size-4" />
								<span>Copy</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<BoltIcon className="size-4" />
								<span>Edit</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuLabel className="text-muted-foreground text-xs font-normal">Pinned action</DropdownMenuLabel>
							<DropdownMenuItem>
								<Layers2Icon className="size-4" />
								<span>Group</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<FileIcon className="size-4" />
								<span>Clone</span>
							</DropdownMenuItem>
							<DropdownMenuItem className="hover:bg-destructive/10 dark:hover:bg-destructive/40" variant="destructive">
								<TrashIcon className="size-4" />
								<span>Delete</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
