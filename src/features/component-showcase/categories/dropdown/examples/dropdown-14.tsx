import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Heading1Icon, Heading2Icon, MinusIcon, PlusIcon, TextQuoteIcon, TypeIcon } from 'lucide-react';

export function Dropdown14() {
	return (
		<div>
			<div className="flex w-full items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button className="rounded-full" variant="ghost" size="icon">
							<PlusIcon className="size-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-55" align="center">
						<DropdownMenuGroup>
							<DropdownMenuLabel className="text-muted-foreground text-xs font-normal">Add block</DropdownMenuLabel>
							<DropdownMenuItem>
								<div className="bg-background flex size-8 items-center justify-center rounded-md border">
									<TypeIcon className="size-4" />
								</div>
								<div className="flex flex-col items-start">
									<span className="text-foreground text-sm font-medium">Text</span>
									<span className="text-muted-foreground text-xs font-normal">Start writing with plain text</span>
								</div>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<div className="bg-background flex size-8 items-center justify-center rounded-md border">
									<TextQuoteIcon className="size-4" />
								</div>
								<div className="flex flex-col items-start">
									<span className="text-foreground text-sm font-medium">Quote</span>
									<span className="text-muted-foreground text-xs font-normal">Capture a quote</span>
								</div>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<div className="bg-background flex size-8 items-center justify-center rounded-md border">
									<MinusIcon className="size-4" />
								</div>
								<div className="flex flex-col items-start">
									<span className="text-foreground text-sm font-medium">Divider</span>
									<span className="text-muted-foreground text-xs font-normal">Visually separate content</span>
								</div>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<div className="bg-background flex size-8 items-center justify-center rounded-md border">
									<Heading1Icon className="size-4" />
								</div>
								<div className="flex flex-col items-start">
									<span className="text-foreground text-sm font-medium">Heading 1</span>
									<span className="text-muted-foreground text-xs font-normal">Big section heading</span>
								</div>
							</DropdownMenuItem>
							<DropdownMenuItem>
								<div className="bg-background flex size-8 items-center justify-center rounded-md border">
									<Heading2Icon className="size-4" />
								</div>
								<div className="flex flex-col items-start">
									<span className="text-foreground text-sm font-medium">Heading 2</span>
									<span className="text-muted-foreground text-xs font-normal">Medium section heading</span>
								</div>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
