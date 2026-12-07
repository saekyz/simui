import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { EllipsisIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export function PresetActions() {
	const [open, setOpen] = useState(false);
	const [open2, setOpen2] = useState(false);
	const contentFilterRef = useRef<HTMLButtonElement>(null);
	const deleteRef = useRef<HTMLButtonElement>(null);
	return (
		<div>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="secondary" size="icon">
						<EllipsisIcon className="size-4" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent className="w-56" align="end">
					<DropdownMenuGroup>
						<DropdownMenuItem onClick={() => contentFilterRef.current.click()}>
							<span>Content filter preferences</span>
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem variant="destructive" onClick={() => deleteRef.current.click()}>
							<span>Delete preset</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<button className="hidden" id="filter" ref={contentFilterRef}>
						Save
					</button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-[512px]">
					<DialogHeader>
						<DialogTitle>Content filter preferences</DialogTitle>
						<DialogDescription>
							The content filter flags text that may violate our content policy. It's powered by our moderation endpoint
							which is free to use to moderate your OpenAI API traffic. Learn more.
						</DialogDescription>
					</DialogHeader>
					<div className="py-6">
						<h4 className="text-muted-foreground text-sm">Playground Warnings</h4>
						<div className="flex items-start justify-between gap-4 pt-3">
							<Switch name="show" id="show" checked={true} />
							<Label className="grid gap-1 font-normal" htmlFor="show">
								<span className="font-semibold">Show a warning when content is flagged</span>
								<span className="text-muted-foreground text-sm">
									A warning will be shown when sexual, hateful, violent or self-harm content is detected.
								</span>
							</Label>
						</div>
					</div>
					<DialogFooter>
						<Button type="submit" variant="secondary" onClick={() => setOpen(false)}>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Dialog open={open2} onOpenChange={setOpen2}>
				<DialogTrigger asChild>
					<button className="hidden" id="delete" ref={deleteRef}>
						Save
					</button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-[512px]">
					<DialogHeader>
						<DialogTitle>Are you absolutely sure?</DialogTitle>
						<DialogDescription>
							This action cannot be undone. This preset will no longer be accessible by you or others you've shared it
							with.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setOpen2(false)}>
							Cancel
						</Button>
						<Button type="submit" variant="destructive" onClick={() => setOpen2(false)}>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
