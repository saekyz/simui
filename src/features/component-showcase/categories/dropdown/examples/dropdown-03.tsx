import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BoltIcon, ChevronDownIcon, CopyPlusIcon, FileIcon, Layers2Icon } from 'lucide-react';

export function Dropdown03() {
	return (
		<div>
			<div className="flex w-40 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Menu with icons</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<CopyPlusIcon className="size-4" />
								<span>Copy</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<BoltIcon className="size-4" />
								<span>Edit</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<Layers2Icon className="size-4" />
								<span>Group</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<FileIcon className="size-4" />
								<span>Clone</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
