import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronRightIcon, EllipsisIcon } from 'lucide-react';

const _context = injectFlexRenderContext<CellContext<Task, unknown>>();

export function ActionDropdown() {
	const _element = _context.row.original;
	return (
		<div>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button className="h-6 w-6 p-0.5" variant="ghost">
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
								Labels <ChevronRightIcon className="ml-auto size-4" />
							</DropdownMenuSubTrigger>
							<DropdownMenuSubContent side="left" align="end">
								<DropdownMenuGroup>
									<DropdownMenuCheckboxItem checked={_element.type === 'Bug'}>
										<span>Bug</span>
									</DropdownMenuCheckboxItem>
									<DropdownMenuCheckboxItem checked={_element.type === 'Feature'}>
										<span>Feature</span>
									</DropdownMenuCheckboxItem>
									<DropdownMenuCheckboxItem checked={_element.type === 'Documentation'}>
										<span>Documentation</span>
									</DropdownMenuCheckboxItem>
								</DropdownMenuGroup>
							</DropdownMenuSubContent>
						</DropdownMenuSub>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuGroup>
						<DropdownMenuItem>
							Delete <span className="ml-auto text-xs tracking-widest opacity-60">⌘⌫</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
