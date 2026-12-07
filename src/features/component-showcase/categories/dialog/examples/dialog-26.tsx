import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { inputClass } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
	ChartColumnStackedIcon,
	ChevronDownIcon,
	ImagePlusIcon,
	MicIcon,
	NotepadTextIcon,
	PaperclipIcon,
	PenLineIcon,
	SparklesIcon,
	SquareSlashIcon,
	ZapIcon,
	type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

interface SupportReason {
	id: number;
	text: string;
	icon: LucideIcon;
}
const reasons: SupportReason[] = [
	{
		id: 1,
		text: 'Create image',
		icon: ImagePlusIcon,
	},
	{
		id: 2,
		text: 'Analyze data',
		icon: ChartColumnStackedIcon,
	},
	{
		id: 3,
		text: 'Make a plan',
		icon: ZapIcon,
	},
	{
		id: 4,
		text: 'Summarize text',
		icon: NotepadTextIcon,
	},
	{
		id: 5,
		text: 'Help me write',
		icon: PenLineIcon,
	},
	{
		id: 6,
		text: 'More',
		icon: SparklesIcon,
	},
];

export function Dialog26() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Request support</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[450px]">
					<div className="flex-1 overflow-y-auto">
						<DialogHeader className="flex flex-col items-center gap-5 p-6">
							<img className="size-14 w-full rounded-md" src="assets/logos/logo-square.svg" alt="Logo" />
							<div className="flex flex-col items-center px-8 text-center">
								<span className="text-muted-foreground text-lg font-semibold">Hi Alexa</span>
								<span className="text-lg font-semibold">Welcome back! How can I help you?</span>
								<span className="text-muted-foreground mt-2 text-sm">
									I’m here to help tackle your tasks. Choose from the prompts below or tell me what you need!
								</span>
							</div>
						</DialogHeader>
						<div className="flex flex-row flex-wrap items-center justify-center gap-2 px-6 pb-8">
							{reasons.map((item, index) => (
								<Label
									key={item.id}
									className="border-input has-data-[state=checked]:border-ring ease relative flex w-fit cursor-pointer items-center justify-center gap-1 rounded-md border py-0.75 pr-2.5 pl-2 shadow-xs transition-colors duration-200 motion-reduce:transition-none"
									htmlFor={item.id}>
									<Checkbox className="hidden" id={item.id} />
									<item.icon className="size-3 opacity-60" />
									<div className="text-secondary-foreground text-sm select-none">{item.text}</div>
								</Label>
							))}
						</div>
						<div className="px-6 pb-6">
							<div className="bg-secondary rounded-md border">
								<div className="-mx-px -mt-px">
									<div className="relative">
										<textarea
											className={cn(inputClass, 'bg-background min-h-20 w-full')}
											type="text"
											placeholder="Ask me anything..."
										/>
										<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 end-0 flex cursor-pointer items-start justify-center pe-3 pt-2.5 peer-disabled:opacity-50">
											<MicIcon className="size-4" />
										</div>
									</div>
								</div>
								<div className="flex justify-between">
									<Button className="flex gap-1 rounded-full pl-1.5" variant="ghost" size="sm">
										<Avatar className="size-4">
											<AvatarImage src="assets/avatars/alan-cooper.png" alt="Alan Cooper" />
											<AvatarFallback className="bg-primary text-primary-foreground">AC</AvatarFallback>
										</Avatar>
										<span className="text-sm">Alexa</span>
										<ChevronDownIcon className="text-muted-foreground size-4" />
									</Button>
									<div className="flex gap-2 px-3">
										<div className="group flex cursor-pointer items-center gap-1">
											<SquareSlashIcon className="text-muted-foreground group-hover:text-primary size-4" />
											<span className="text-muted-foreground group-hover:text-primary text-xs">Shortcuts</span>
										</div>
										<div className="group flex cursor-pointer items-center gap-1">
											<PaperclipIcon className="text-muted-foreground group-hover:text-primary size-4" />
											<span className="text-muted-foreground group-hover:text-primary text-xs">Attach</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
