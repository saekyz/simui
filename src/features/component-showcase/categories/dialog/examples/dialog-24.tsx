import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';

interface DialogStep {
	id: number;
	title: string;
	description: string;
}
const steps: DialogStep[] = [
	{
		id: 1,
		title: 'Welcome to SimUI',
		description: 'Discover a powerful collection of components designed to enhance your development workflow.',
	},
	{
		id: 2,
		title: 'Explore the Components',
		description: 'Browse through a wide range of components that can be easily integrated into your projects.',
	},
	{
		id: 3,
		title: 'Join the Community',
		description: 'Connect with other developers, share your projects, and get inspired by the SimUI community.',
	},
	{
		id: 4,
		title: 'Get Started',
		description: 'Start building amazing applications with SimUI and take your development to the next level.',
	},
];

export function Dialog24() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [currentStepIndex, setCurrentStepIndex] = useState(1);
	const currentStep = steps.find((step) => step.id === currentStepIndex);
	function onNextStep(): void {
		if (currentStepIndex < steps.length) {
			setCurrentStepIndex((index) => index + 1);
		} else {
			closeDialog();
		}
	}
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Onboarding</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[400px]">
					<div className="p-2">
						<img
							className="w-full rounded-md"
							src="/assets/logos/logo-with-bg.png"
							alt="Logo"
							width="382"
							height="216"
						/>
					</div>
					<div className="px-6 pt-3 pb-6">
						<div className="flex flex-col gap-1 pb-4">
							<h3 className="text-lg font-semibold">{currentStep?.title}</h3>
							<p className="text-muted-foreground text-sm">{currentStep?.description}</p>
						</div>
						<div className="flex justify-between">
							<div className="flex items-center justify-center gap-2">
								{steps.map((step, index) => (
									<div key={step.id} className={cn(step.id === currentStep?.id ? 'opacity-100' : 'opacity-20')} />
								))}
							</div>
							<div className="flex gap-2">
								<Button size="sm" variant="outline" onClick={() => closeDialog()}>
									Skip
								</Button>
								<Button className="group" size="sm" onClick={() => onNextStep()}>
									{currentStepIndex === steps.length ? (
										<>Okay</>
									) : (
										<>
											Next{' '}
											<ArrowRightIcon className="ms-1 size-4 transition-transform duration-150 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5" />
										</>
									)}
								</Button>
							</div>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
