import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
	ArrowRightIcon,
	BotIcon,
	CheckIcon,
	ChevronDownIcon,
	ChevronUpIcon,
	MessageSquareIcon,
	PlayIcon,
	SparkleIcon,
	type LucideIcon,
} from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { useState } from 'react';

interface Step {
	id: string;
	icon: LucideIcon;
	title: string;
	content: string;
	isFinished: boolean;
}

const stepsData: Step[] = [
	{
		id: 'card-13-1',
		icon: BotIcon,
		title: 'Meet your agent',
		content: 'A focused workspace where you brief an agent, watch it work, and pick up the results.',
		isFinished: false,
	},
	{
		id: 'card-13-2',
		icon: SparkleIcon,
		title: 'Skills add abilities',
		content:
			'Drop in skills to extend your agent’s capabilities. SimUI’s modular design allows you to easily integrate new features and customize existing ones to fit your needs.',
		isFinished: false,
	},
	{
		id: 'card-13-3',
		icon: MessageSquareIcon,
		title: 'Chats keep history',
		content:
			'Every task lives as a chat. Reopen one anytime to review the history, pick up where you left off, or even share it with a friend. SimUI’s intuitive interface makes it easy to manage and navigate your chats.',
		isFinished: false,
	},
	{
		id: 'card-13-4',
		icon: PlayIcon,
		title: 'Try a task',
		content:
			"SimUI is built with performance in mind. Components are lightweight, tree-shakable, and optimized  for modern browsers. They're designed to maintain responsiveness even in complex applications.",
		isFinished: false,
	},
];

export function Card13() {
	const [steps, setSteps] = useState<Step[]>(stepsData);
	const totalStep = steps.length;
	const currentStep = (() => {
		const current = steps.find((item) => !item.isFinished);
		return current ? current.id : steps[steps.length - 1].id;
	})();
	const currentStepIndex = steps.findIndex((item) => item.id === currentStep) + 1;
	const numberOfLeftSteps = steps.filter((item) => !item.isFinished).length;
	function finishStep(id: string): void {
		setSteps((steps) => steps.map((item) => (item.id === id ? { ...item, isFinished: true } : item)));
	}
	function resetSteps(): void {
		setSteps((steps) => steps.map((item) => ({ ...item, isFinished: false })));
	}
	return (
		<div className="w-full">
			<section className="bg-muted mx-auto flex w-full max-w-120 flex-col gap-4 rounded-4xl p-1.5 shadow-none">
				<CardHeader className="flex flex-row items-center justify-between px-6 pt-4">
					<div className="flex items-center gap-2">
						<CardTitle>Get started</CardTitle>
						<Badge className="text-muted-foreground" variant="outline">
							{currentStepIndex} / {totalStep}
						</Badge>
					</div>
					{numberOfLeftSteps > 0 ? (
						<span className="text-muted-foreground text-xs">
							{numberOfLeftSteps} {numberOfLeftSteps === 1 ? 'step' : 'steps'} left
						</span>
					) : (
						<span className="text-muted-foreground text-xs">All done</span>
					)}
				</CardHeader>
				<Card className="ring-background! w-full rounded-3xl py-4">
					<CardContent className="flex flex-col gap-1 px-4">
						{numberOfLeftSteps === 0 ? (
							<div className="flex flex-col items-start gap-4 px-4 py-6">
								<div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100">
									<CheckIcon className="size-6 text-emerald-600" />
								</div>
								<div className="flex flex-col items-start gap-1">
									<h2 className="text-lg font-semibold">You're all set</h2>
									<span className="text-muted-foreground text-sm">That's the tour. Time to make something cool!</span>
								</div>
								<Button className="rounded-full" variant="secondary" onClick={() => resetSteps()}>
									Start over
								</Button>
							</div>
						) : (
							<div className="px-2">
								<Accordion type="single" key={currentStep} defaultValue={currentStep}>
									{steps.map((item, index) => (
										<AccordionItem key={item.id} className="border-dashed" value={item.id}>
											<AccordionPrimitive.Header className="flex">
												<AccordionPrimitive.Trigger
													className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! **:data-[slot=accordion-support-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-support-icon]:text-[calc(var(--spacing)*4)] **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
													data-slot="accordion-trigger">
													<item.icon className="pointer-events-none me-4 shrink-0" data-slot="accordion-support-icon" />{' '}
													{item.title}{' '}
													<ChevronDownIcon
														className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
														data-slot="accordion-trigger-icon"
													/>
													<ChevronUpIcon
														className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
														data-slot="accordion-trigger-icon"
													/>
												</AccordionPrimitive.Trigger>
											</AccordionPrimitive.Header>
											<AccordionContent className="flex flex-col gap-1 pl-8.5">
												<p className="text-muted-foreground">{item.content}</p>
												<Button className="rounded-full" onClick={() => finishStep(item.id)}>
													Got it{' '}
													<ArrowRightIcon className="transition-transform motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn09:translate-x-0.5" />
												</Button>
											</AccordionContent>
										</AccordionItem>
									))}
								</Accordion>
							</div>
						)}
					</CardContent>
				</Card>
			</section>
		</div>
	);
}
