import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon } from 'lucide-react';

export function Button32() {
	return (
		<div>
			<ToggleGroup type="multiple" className="divide-background inline-flex divide-x">
				<ToggleGroupItem
					className="bg-primary/80! text-primary-foreground hover:bg-primary! hover:text-primary-foreground data-[state=on]:bg-primary! data-[state=on]:text-primary-foreground min-w-0 shrink-0 rounded-none rounded-l-md px-3 shadow-none focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l"
					value="left"
					variant="default">
					<AlignLeftIcon className="size-4" />
				</ToggleGroupItem>
				<ToggleGroupItem
					className="bg-primary/80! text-primary-foreground hover:bg-primary! hover:text-primary-foreground data-[state=on]:bg-primary! data-[state=on]:text-primary-foreground min-w-0 shrink-0 rounded-none px-3 shadow-none focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l"
					value="top"
					variant="default">
					<AlignCenterIcon className="size-4" />
				</ToggleGroupItem>
				<ToggleGroupItem
					className="bg-primary/80! text-primary-foreground hover:bg-primary! hover:text-primary-foreground data-[state=on]:bg-primary! data-[state=on]:text-primary-foreground min-w-0 shrink-0 rounded-none px-3 shadow-none focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l"
					value="bottom"
					variant="default">
					<AlignRightIcon className="size-4" />
				</ToggleGroupItem>
				<ToggleGroupItem
					className="bg-primary/80! text-primary-foreground hover:bg-primary! hover:text-primary-foreground data-[state=on]:bg-primary! data-[state=on]:text-primary-foreground min-w-0 shrink-0 rounded-none rounded-r-md px-3 shadow-none focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l"
					value="right"
					variant="default">
					<AlignJustifyIcon className="size-4" />
				</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
}
