import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';

interface PopoverStep {
	title: string;
	description: string;
}
const steps: PopoverStep[] = [
	{
		title: 'Welcome',
		description:
			'Get started with a comprehensive quick overview of the interface and learn about the main features available to you.',
	},
	{
		title: 'Quick actions',
		description:
			'Access your most frequently used actions and shortcuts right from here to streamline your workflow and boost productivity.',
	},
	{
		title: 'Help',
		description:
			'Need assistance or have questions about any feature? Visit our comprehensive Help Center anytime for detailed guides.',
	},
	{
		title: 'Settings',
		description:
			'Customize your experience by adjusting preferences, themes, and configurations to match your working style and needs.',
	},
	{
		title: 'Explore',
		description:
			'Discover advanced features and hidden gems throughout the application to unlock its full potential and capabilities.',
	},
];

export function Popover11() {
	const [currentStep, setCurrentStep] = useState(0);
	function nextStep(): void {
		if (currentStep < steps.length - 1) {
			setCurrentStep((value: number) => value + 1);
		}
	}
	function previousStep(): void {
		if (currentStep > 0) {
			setCurrentStep((value: number) => value - 1);
		}
	}
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button variant="outline">Tooltip-like with nav</Button>
				</PopoverTrigger>
				<PopoverContent className="grid gap-1" sideOffset={5}>
					<div className="text-sm font-medium">{steps[currentStep].title}</div>
					<p className="text-muted-foreground text-xs">{steps[currentStep].description}</p>
					<div className="mt-1 flex items-center justify-between gap-2">
						<span className="text-muted-foreground text-xs">
							{currentStep + 1}/{steps.length}
						</span>
						<div>
							<Button
								className="size-6"
								variant="ghost"
								size="icon"
								disabled={currentStep === 0}
								onClick={() => previousStep()}>
								<ArrowLeftIcon className="size-4" />
							</Button>
							<Button
								className="size-6"
								variant="ghost"
								size="icon"
								disabled={currentStep === steps.length - 1}
								onClick={() => nextStep()}>
								<ArrowRightIcon className="size-4" />
							</Button>
						</div>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
