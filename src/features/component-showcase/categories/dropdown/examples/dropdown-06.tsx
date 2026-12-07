import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';

export function Dropdown06() {
	const [angular, setAngular] = useState(true);
	const [tailwind, setTailwind] = useState(false);
	const [rxjs, setRxjs] = useState(false);
	const [typescript, setTypescript] = useState(true);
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
							<DropdownMenuCheckboxItem checked={angular} onClick={() => setAngular(!angular)}>
								<span>Angular</span>
							</DropdownMenuCheckboxItem>
							<DropdownMenuCheckboxItem checked={tailwind} onClick={() => setTailwind(!tailwind)}>
								<span>TailwindCSS</span>
							</DropdownMenuCheckboxItem>
							<DropdownMenuCheckboxItem disabled checked={rxjs} onClick={() => setRxjs(!rxjs)}>
								<span>RxJS</span>
							</DropdownMenuCheckboxItem>
							<DropdownMenuCheckboxItem checked={typescript} onClick={() => setTypescript(!typescript)}>
								<span>TypeScript</span>
							</DropdownMenuCheckboxItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
