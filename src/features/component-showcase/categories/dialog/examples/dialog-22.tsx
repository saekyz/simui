import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Spinner } from '@/components/ui/spinner';
import { CheckIcon, RefreshCwIcon } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface PlanOption {
	title: string;
	subtitle: string;
	value: string;
}
const options: PlanOption[] = [
	{
		title: 'Essential',
		subtitle: '$4 per member/month',
		value: 'essential',
	},
	{
		title: 'Standard',
		subtitle: '$19 per member/month',
		value: 'standard',
	},
	{
		title: 'Enterprise',
		subtitle: '$32 per member/month',
		value: 'enterprise',
	},
];

export function Dialog22() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const form = useForm({ defaultValues: { plan: 'standard' } });
	const [isProcessing, setIsProcessing] = useState(false);
	function onSubmit(): void {
		setIsProcessing(true);
		setTimeout(() => {
			setIsProcessing(false);
			setDialogOpen(false);
		}, 2000);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-22-button" variant="outline">
						Change plan
					</Button>
				</DialogTrigger>
				<DialogContent className="max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] overflow-y-auto p-0 sm:max-w-[400px]">
					<div className="flex-1 overflow-y-auto p-6">
						<div className="flex flex-col gap-2">
							<div className="flex size-11 items-center justify-center rounded-full border">
								<RefreshCwIcon className="size-4" />
							</div>
							<div className="flex flex-col gap-1">
								<h2 className="text-lg leading-none font-semibold">Change your plan</h2>
								<p className="text-muted-foreground text-sm">Pick one of the following plans.</p>
							</div>
						</div>
						<form noValidate onSubmit={form.handleSubmit(() => onSubmit())}>
							<div className="mt-4 flex flex-col gap-4">
								<Controller
									control={form.control}
									name="plan"
									render={({ field }) => (
										<RadioGroup
											className="flex flex-col gap-2 rounded-md shadow-xs"
											value={field.value}
											onValueChange={field.onChange}>
											{options.map((option, index) => (
												<Label
													key={option.value}
													className="border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex flex-1 cursor-pointer flex-col items-start justify-center rounded-md border px-4 py-3 text-center text-sm transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-[state=checked]:z-10 has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 motion-reduce:transition-none"
													htmlFor={option.value}>
													<div className="flex w-full flex-row justify-center gap-1 text-left font-normal select-none">
														<div className="flex flex-1 flex-col">
															<span className="text-sm">{option.title}</span>
															<span className="text-muted-foreground text-xs">{option.subtitle}</span>
														</div>
														<RadioGroupItem
															className="flex items-center justify-center"
															id={option.value}
															value={option.value}>
															<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
																<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
																<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
															</div>
														</RadioGroupItem>
													</div>
												</Label>
											))}
										</RadioGroup>
									)}
								/>
								<div className="flex flex-col gap-3">
									<span className="text-sm">Features include:</span>
									<div className="text-muted-foreground flex flex-col gap-1">
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">Create unlimited projects.</span>
										</div>
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">Remove watermarks.</span>
										</div>
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">Add unlimited users and free viewers.</span>
										</div>
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">Upload unlimited files.</span>
										</div>
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">7-day money back guarantee.</span>
										</div>
										<div className="flex items-center gap-2">
											<CheckIcon className="size-4" />
											<span className="text-sm">Advanced permissions.</span>
										</div>
									</div>
								</div>
							</div>
							<Button className="mt-4 w-full" type="submit" size="sm" disabled={isProcessing}>
								{isProcessing ? (
									<>
										<Spinner className="mr-2 size-4" /> Processing...
									</>
								) : (
									<>Change plan</>
								)}
							</Button>
							<Button
								className="mt-2 w-full"
								type="button"
								size="sm"
								variant="outline"
								onClick={() => setDialogOpen(false)}>
								Cancel
							</Button>
						</form>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
