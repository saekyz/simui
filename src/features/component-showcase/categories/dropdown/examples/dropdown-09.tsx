import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	ArchiveRestoreIcon,
	BellIcon,
	ChevronDownIcon,
	ChevronRightIcon,
	CpuIcon,
	PlusIcon,
	Share2Icon,
	TrashIcon,
} from 'lucide-react';
import { useState } from 'react';

export function Dropdown09() {
	const [value, setValue] = useState('angular');
	const [email, setEmail] = useState(true);
	const [push, setPush] = useState(false);
	return (
		<div>
			<div className="flex w-50 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Rich menu with icons</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<PlusIcon className="size-4" />
								<span>New</span>
								<DropdownMenuShortcut className="border-input bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 items-center rounded border px-1 text-[10px]">
									⌘N
								</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuRadioGroup value={value} onValueChange={setValue}>
							<DropdownMenuSub>
								<DropdownMenuSubTrigger className="flex justify-between">
									<div className="flex items-center gap-2">
										<CpuIcon className="size-4" />
										<span>Framework</span>
									</div>
									<ChevronRightIcon className="size-4" />
								</DropdownMenuSubTrigger>
								<DropdownMenuSubContent className="w-40" align="start">
									<DropdownMenuRadioItem value="angular">
										<span>Angular</span>
									</DropdownMenuRadioItem>
									<DropdownMenuRadioItem value="typescript">
										<span>TypeScript</span>
									</DropdownMenuRadioItem>
									<DropdownMenuRadioItem value="rxjs">
										<span>RxJS</span>
									</DropdownMenuRadioItem>
									<DropdownMenuRadioItem value="tailwindcss">
										<span>TailwindCSS</span>
									</DropdownMenuRadioItem>
								</DropdownMenuSubContent>
							</DropdownMenuSub>
							<DropdownMenuSub>
								<DropdownMenuSubTrigger className="flex justify-between">
									<div className="flex items-center gap-2">
										<BellIcon className="size-4" />
										<span>Notifications</span>
									</div>
									<ChevronRightIcon className="size-4" />
								</DropdownMenuSubTrigger>
								<DropdownMenuSubContent className="w-40" align="start">
									<DropdownMenuCheckboxItem
										checked={email}
										onCheckedChange={setEmail}
										onSelect={(event) => event.preventDefault()}>
										<span>Email</span>
									</DropdownMenuCheckboxItem>
									<DropdownMenuCheckboxItem
										checked={push}
										onCheckedChange={setPush}
										onSelect={(event) => event.preventDefault()}>
										<span>Push</span>
									</DropdownMenuCheckboxItem>
								</DropdownMenuSubContent>
							</DropdownMenuSub>
						</DropdownMenuRadioGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<Share2Icon className="size-4" />
								<span>Share</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<ArchiveRestoreIcon className="size-4" />
								<span>Archive</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem className="hover:bg-destructive/10 dark:hover:bg-destructive/40" variant="destructive">
								<TrashIcon className="size-4" />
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
