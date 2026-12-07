import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { BellRingIcon, CalendarIcon, ClockIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function Dialog25() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function acceptInvitation(): void {
		toast.success('Accepted!', {
			description: 'Your response has been sent to the organizer.',
		});
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Meeting invitation</Button>
				</DialogTrigger>
				<DialogContent className="max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] overflow-y-auto p-0 sm:max-w-[400px]">
					<div className="flex items-center justify-center pt-6">
						<div className="flex h-14 w-16 flex-col rounded-lg border text-center">
							<div className="bg-muted flex h-6 items-center justify-center text-xs">JAN</div>
							<div className="text-md flex flex-1 items-center justify-center text-center text-lg font-semibold">
								10
							</div>
						</div>
					</div>
					<div className="px-6 pt-4 pb-5 text-center">
						<div className="text-lg">Invitation: Product demo</div>
						<div className="text-muted-foreground text-sm">Phuong Tran - Friday, Jan 10, 2025</div>
					</div>
					<div className="flex flex-col gap-5 px-6">
						<div className="flex flex-col gap-3">
							<span className="text-sm font-semibold">Details</span>
							<div className="flex flex-col gap-2">
								<div className="flex items-center gap-2">
									<CalendarIcon className="text-muted-foreground" />
									<span className="text-muted-foreground text-sm">Friday, Jan 10, 2025</span>
								</div>
								<div className="flex items-center gap-2">
									<ClockIcon className="text-muted-foreground" />
									<span className="text-muted-foreground text-sm">1:30 PM - 3:30 PM</span>
								</div>
								<div className="flex items-center gap-2">
									<BellRingIcon className="text-muted-foreground" />
									<span className="text-muted-foreground text-sm">10 min before</span>
								</div>
							</div>
						</div>
						<div className="flex flex-col gap-3">
							<span className="text-sm font-semibold">Organizer</span>
							<div className="flex gap-2">
								<Avatar className="border-border/50 size-10 border">
									<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
									<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
								</Avatar>
								<div className="flex flex-col">
									<span className="text-sm font-semibold">Mathilde Lewis</span>
									<span className="text-muted-foreground text-sm">lewis@simui.dev</span>
								</div>
							</div>
						</div>
						<div className="flex flex-col gap-3">
							<span className="text-sm font-semibold">Attendees</span>
							<div className="flex gap-2">
								<div className="flex -space-x-3.5">
									<Avatar className="border-background size-10 border-2">
										<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
										<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
									</Avatar>
									<Avatar className="border-background size-10 border-2">
										<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
										<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
									</Avatar>
									<Avatar className="border-background size-10 border-2">
										<AvatarImage src="/assets/avatars/skylar-dias.png" alt="Skylar Dias" />
										<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
									</Avatar>
									<Avatar className="border-background size-10 border-2">
										<AvatarImage src="/assets/avatars/alexis-sears.png" alt="Alexis Sears" />
										<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
									</Avatar>
									<Avatar className="border-background size-10 border-2">
										<AvatarFallback className="bg-muted text-muted-foreground text-sm">+3</AvatarFallback>
									</Avatar>
								</div>
								<Button
									className="bg-background text-muted-foreground hover:border-muted-foreground/60 flex size-10 items-center justify-center rounded-full border border-dashed"
									variant="link"
									size="icon">
									<PlusIcon className="size-6" />
								</Button>
							</div>
							<div className="flex gap-2 text-sm">
								<span className="font-semibold">7 guests</span>
								<div className="bg-border h-6 w-px" />
								<span className="text-muted-foreground">5 accept</span>
								<div className="bg-border h-6 w-px" />
								<span className="text-muted-foreground">2 pending</span>
							</div>
						</div>
					</div>
					<div className="flex justify-end gap-2 px-6 pt-8 pb-6">
						<Button variant="outline" onClick={() => setDialogOpen(false)}>
							Decline
						</Button>
						<Button onClick={() => acceptInvitation()}>Accept</Button>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
