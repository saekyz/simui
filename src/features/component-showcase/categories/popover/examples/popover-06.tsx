import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

interface PopoverStep {
	title: string;
	description: string;
}
const steps: PopoverStep[] = [
	{
		title: 'Welcome',
		description: 'Get started with a quick overview of the interface.',
	},
	{
		title: 'Quick actions',
		description: 'Access your most frequent actions right from here.',
	},
	{
		title: 'Help',
		description: 'Need assistance? Visit our Help Center anytime.',
	},
];

export function Popover06() {
	const [currentStep, setCurrentStep] = useState(0);
	function nextStep(): void {
		setCurrentStep((value: number) => (value + 1) % steps.length);
	}
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						Tooltip-like with steps
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid gap-1" sideOffset={5}>
					<div className="text-sm font-medium">{steps[currentStep].title}</div>
					<p className="text-muted-foreground text-xs">{steps[currentStep].description}</p>
					<div className="mt-1 flex items-center justify-between gap-2">
						<span className="text-muted-foreground text-xs">
							{currentStep + 1}/{steps.length}
						</span>
						<button className="text-xs font-medium hover:underline" onClick={() => nextStep()}>
							{currentStep === steps.length - 1 ? <>Start over</> : <>Next</>}
						</button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
