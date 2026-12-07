import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckIcon, CopyIcon, Trash2Icon, UserPlusIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export function Dialog17() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [copied, setCopied] = useState<boolean>(false);
	const [members, setMembers] = useState<{ id: number; email: string }[]>([
		{ id: 1, email: 'alancooper@simui.com' },
		{ id: 2, email: 'christina@siumui.com' },
	]);
	const nextId = useRef(3);
	function addMember(): void {
		setMembers((list) => [...list, { id: nextId.current++, email: '' }]);
	}
	function removeMember(index: number): void {
		setMembers((list) => list.filter((_, i) => i !== index));
	}
	function updateMember(index: number, email: string): void {
		setMembers((list) => list.map((member, i) => (i === index ? { ...member, email } : member)));
	}
	function closeDialog(): void {
		setDialogOpen(false);
	}
	function onSelect(): void {
		setCopied(true);
		navigator.clipboard.writeText('https://simui.dev/reference/12374');
		setTimeout(() => {
			setCopied(false);
		}, 1500);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-17-button" variant="outline">
						Invite members
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] p-0 sm:max-w-[400px]">
					<div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
						<div className="flex flex-col gap-2">
							<div className="flex size-11 items-center justify-center rounded-full border">
								<UserPlusIcon className="size-4" />
							</div>
							<div className="flex flex-col gap-1">
								<h2 className="text-lg leading-none font-semibold">Invite contributors</h2>
								<p className="text-muted-foreground text-sm">
									Your new project has been created. Invite new member to contribute on this project.
								</p>
							</div>
						</div>
						<form
							onSubmit={(event) => {
								event.preventDefault();
								closeDialog();
							}}>
							<div className="flex flex-col gap-3">
								<span className="text-foreground text-sm">Invite via email</span>
								{members.map((member, index) => (
									<div key={member.id} className="flex gap-2">
										<Input
											className="flex-1 text-sm"
											type="email"
											placeholder="Email"
											value={member.email}
											onChange={(event) => updateMember(index, event.target.value)}
										/>
										{members.length > 1 ? (
											<Button
												className="size-9 shrink-0"
												variant="ghost"
												size="icon"
												type="button"
												onClick={() => removeMember(index)}>
												<Trash2Icon className="size-4" />
											</Button>
										) : null}
									</div>
								))}
								<span
									className="text-muted-foreground hover:text-primary w-fit cursor-pointer text-sm underline hover:no-underline"
									onClick={() => addMember()}>
									+ Add another
								</span>
								<Button type="submit" size="sm">
									Send invites
								</Button>
							</div>
						</form>
						<hr className="my-1 border-t" />
						<div className="w-full">
							<div className="text-foreground mb-2 text-sm">Invite via link</div>
							<div className="relative">
								<Input
									className="peer w-full pe-9 text-sm"
									type="email"
									readOnly
									value="https://simui.dev/reference/12374"
								/>
								<Tooltip>
									<TooltipTrigger asChild>
										<Button
											className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 ease absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] duration-150 outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed motion-reduce:transition-none"
											variant="link"
											size="icon"
											disabled={copied}
											onClick={() => onSelect()}>
											<CopyIcon
												className={cn('size-4 transition-all motion-reduce:transition-none', {
													'scale-95 opacity-0': copied,
													'scale-100 opacity-100': !copied,
												})}
											/>
											<CheckIcon
												className={cn('absolute size-4 text-emerald-500 transition-all motion-reduce:transition-none', {
													'scale-95 opacity-0': !copied,
													'scale-100 opacity-100': copied,
												})}
											/>
										</Button>
									</TooltipTrigger>
									<TooltipContent>Copy to clipboard</TooltipContent>
								</Tooltip>
							</div>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
