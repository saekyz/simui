import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react';

export function Dropdown08() {
	return (
		<div>
			<div className="flex w-30 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Rich menu</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Edit</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘E
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Duplicate</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘D
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Archive</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘A
								</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuSub>
								<DropdownMenuSubTrigger className="flex justify-between">
									<span>More</span>
									<ChevronRightIcon className="size-4" />
								</DropdownMenuSubTrigger>
								<DropdownMenuSubContent className="w-40" side="right" align="start">
									<DropdownMenuItem>Move to project</DropdownMenuItem>
									<DropdownMenuItem>Move to folder</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem>Advance options</DropdownMenuItem>
								</DropdownMenuSubContent>
							</DropdownMenuSub>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Share</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Add to favorites</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem className="hover:bg-destructive/10 dark:hover:bg-destructive/40" variant="destructive">
								<span>Delete</span>
								<DropdownMenuShortcut className="border-destructive/40 text-destructive ms-auto -me-1 inline-flex h-5 items-center rounded border bg-transparent px-1 text-[10px]">
									⌘⌫
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
