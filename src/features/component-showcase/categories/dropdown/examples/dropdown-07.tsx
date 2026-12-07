import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';

export function Dropdown07() {
	const [value, setValue] = useState('angular');
	return (
		<div>
			<div className="flex w-35 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="h-9 w-full" variant="outline" size="sm">
							<span>Radio items</span>
							<ChevronDownIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-35" align="center">
						<DropdownMenuRadioGroup value={value} onValueChange={setValue}>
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
						</DropdownMenuRadioGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
