import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDownIcon } from 'lucide-react';

export function Dropdown02() {
	return (
		<div>
			<div className="flex w-50 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Same width of trigger</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-50" align="center">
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
