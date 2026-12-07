import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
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
						<DropdownMenuGroup>
							<DropdownMenuRadioItem checked={value === 'angular'} onClick={() => setValue('angular')}>
								<span>Angular</span>
							</DropdownMenuRadioItem>
							<DropdownMenuRadioItem checked={value === 'typescript'} onClick={() => setValue('typescript')}>
								<span>TypeScript</span>
							</DropdownMenuRadioItem>
							<DropdownMenuRadioItem checked={value === 'rxjs'} onClick={() => setValue('rxjs')}>
								<span>RxJS</span>
							</DropdownMenuRadioItem>
							<DropdownMenuRadioItem checked={value === 'tailwindcss'} onClick={() => setValue('tailwindcss')}>
								<span>TailwindCSS</span>
							</DropdownMenuRadioItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
