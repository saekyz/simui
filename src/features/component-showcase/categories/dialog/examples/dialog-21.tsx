import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Spinner } from '@/components/ui/spinner';
import { BadgeCheckIcon, MessagesSquareIcon, WalletCardsIcon } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

export function Dialog21() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const form = useForm({ defaultValues: { plan: 'basic' } });
	const [isProcessing, setIsProcessing] = useState(false);
	function onSubmit(): void {
		setIsProcessing(true);
		setTimeout(() => {
			setIsProcessing(false);
			setDialogOpen(false);
		}, 1000);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-21-button" variant="outline">
						Select plan
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] p-0 sm:max-w-[600px]">
					<div className="flex-1 overflow-y-auto">
						<div className="flex flex-row gap-2 border-b px-6 py-5">
							<div className="flex size-11 items-center justify-center rounded-lg border">
								<WalletCardsIcon className="size-6" />
							</div>
							<div className="flex flex-col justify-center gap-1">
								<h2 className="leading-none font-semibold">Select plan</h2>
								<p className="text-muted-foreground text-sm leading-none">Simple and flexible per-user pricing.</p>
							</div>
						</div>
						<div className="px-6 py-5">
							<form noValidate onSubmit={form.handleSubmit(() => onSubmit())}>
								<Controller
									control={form.control}
									name="plan"
									render={({ field }) => (
										<RadioGroup
											className="flex flex-col gap-3 rounded-md sm:flex-row"
											value={field.value}
											onValueChange={field.onChange}>
											<Label
												className="border-input has-data-[state=checked]:border-primary has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex flex-1 cursor-pointer flex-col items-start justify-center rounded-md border px-[17px] py-[13px] text-center text-sm shadow-xs transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 has-data-[state=checked]:border-[2px] has-data-[state=checked]:p-0 has-data-[state=checked]:px-4 has-data-[state=checked]:py-3 motion-reduce:transition-none"
												htmlFor="basic-plan-21">
												<div className="flex w-full flex-col text-left font-normal select-none">
													<div className="mb-1 flex flex-row justify-between">
														<span className="text-lg font-semibold">10$ per month</span>
														<RadioGroupItem className="self-start" id="basic-plan-21" value="basic">
															<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
																<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
																<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
															</div>
														</RadioGroupItem>
													</div>
													<span className="text-base">Basic plan</span>
													<span className="text-muted-foreground">Billed annually</span>
													<div className="mt-3 flex flex-col gap-3">
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Basic features</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Basic reporting</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Up to 10 individual users</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>20 GB data per user</span>
														</div>
													</div>
												</div>
											</Label>
											<Label
												className="border-input has-data-[state=checked]:border-primary has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex flex-1 cursor-pointer flex-col items-start justify-center rounded-md border px-[17px] py-[13px] text-center text-sm shadow-xs transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 has-data-[state=checked]:border-[2px] has-data-[state=checked]:px-4 has-data-[state=checked]:py-3 motion-reduce:transition-none"
												htmlFor="business-plan-21">
												<div className="flex w-full flex-col text-left font-normal select-none">
													<div className="mb-1 flex flex-row justify-between">
														<span className="text-lg font-semibold">25$ per month</span>
														<RadioGroupItem className="self-start" id="business-plan-21" value="business">
															<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
																<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
																<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
															</div>
														</RadioGroupItem>
													</div>
													<span className="text-base">Business plan</span>
													<span className="text-muted-foreground">Billed annually</span>
													<div className="mt-3 flex flex-col gap-3">
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Advanced features</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Advanced reporting</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>Up to 20 individual users</span>
														</div>
														<div className="flex items-center justify-start gap-2 text-sm">
															<BadgeCheckIcon className="size-6" />
															<span>40 GB data per user</span>
														</div>
													</div>
												</div>
											</Label>
										</RadioGroup>
									)}
								/>
							</form>
						</div>
						<DialogFooter className="bg-muted/50 border-t px-6 py-5">
							<Button className="hidden sm:inline-flex" variant="outline" size="sm">
								<MessagesSquareIcon className="mr-2 size-4" /> Chat to us
							</Button>
							<div className="ml-auto flex flex-row gap-2 max-sm:flex-1">
								<Button className="max-sm:flex-1" variant="outline" size="sm">
									Cancel
								</Button>
								<Button
									className="max-sm:flex-1"
									type="submit"
									size="sm"
									disabled={isProcessing}
									onClick={() => onSubmit()}>
									{isProcessing ? (
										<>
											<Spinner className="mr-2 size-4" /> Processing...
										</>
									) : (
										<>Select plan</>
									)}
								</Button>
							</div>
						</DialogFooter>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
