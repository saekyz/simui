import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EllipsisIcon } from 'lucide-react';

export function Dropdown01() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" size="icon">
							<EllipsisIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span>Option 1</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Option 2</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Option 3</span>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span>Option 4</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
