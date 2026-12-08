import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Spinner } from '@/components/ui/spinner';
import { type MaskitoOptions } from '@maskito/core';
import { useMaskito } from '@maskito/react';
import { WalletCardsIcon } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

const cvcMask: MaskitoOptions = {
	mask: [/\d/, /\d/, /\d/],
	overwriteMode: 'replace',
	preprocessors: [
		({ elementState, data }) => ({
			elementState,
			data: data.replace(/\D/g, ''),
		}),
	],
};
const expiryDateMask: MaskitoOptions = {
	mask: [/\d/, /[0-9]/, '/', /\d/, /\d/],
	overwriteMode: 'replace',
};
const nameMask: MaskitoOptions = {
	mask: /.+/,
	overwriteMode: 'replace',
	postprocessors: [({ value, selection }) => ({ value: value.toUpperCase(), selection })],
};
const creditCardMask: MaskitoOptions = {
	mask: [
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		' ',
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		' ',
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		' ',
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
		/[0-9]/,
	],
	overwriteMode: 'replace',
	preprocessors: [({ elementState, data }) => ({ elementState, data: data.replace(/\D/g, '') })],
};

export function Dialog20() {
	const [isProcessing, setIsProcessing] = useState(false);
	const [dialogOpen, setDialogOpen] = useState(false);
	const form = useForm({ defaultValues: { plan: 'yearly', fullName: '', cardNumber: '', expiryDate: '', cvc: '' } });
	const fullNameField = form.register('fullName', { required: true });
	const cardNumberField = form.register('cardNumber', { required: true });
	const expiryDateField = form.register('expiryDate', { required: true });
	const cvcField = form.register('cvc', { required: true });
	const maskitoRef = useMaskito({ options: nameMask });
	const maskitoRef2 = useMaskito({ options: creditCardMask });
	const maskitoRef3 = useMaskito({ options: expiryDateMask });
	const maskitoRef4 = useMaskito({ options: cvcMask });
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
					<Button id="dialog-01-button" variant="outline">
						Checkout
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] p-0 sm:max-w-[400px]">
					<div className="flex-1 overflow-y-auto p-6">
						<div className="flex flex-col gap-2">
							<div className="flex size-11 items-center justify-center rounded-lg border">
								<WalletCardsIcon className="size-6" />
							</div>
							<div className="flex flex-col gap-1">
								<h2 className="text-lg leading-none font-semibold">Confirm and pay</h2>
								<p className="text-muted-foreground text-sm">Pay securely and cancel any time.</p>
							</div>
						</div>
						<form noValidate onSubmit={form.handleSubmit(() => onSubmit())}>
							<div className="mt-4 flex flex-col gap-4">
								<Controller
									control={form.control}
									name="plan"
									render={({ field }) => (
										<RadioGroup
											className="flex gap-3 rounded-md shadow-xs"
											value={field.value}
											onValueChange={field.onChange}>
											<Label
												className="border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex h-fit flex-1 cursor-pointer flex-col items-start justify-center rounded-md border px-4 py-3 text-center text-sm transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 motion-reduce:transition-none"
												htmlFor="monthly-20">
												<div className="flex w-full flex-col gap-1 text-left font-normal select-none">
													<span>Monthly</span>
													<span className="text-muted-foreground">25$/month</span>
												</div>
												<RadioGroupItem id="monthly-20" value="monthly" indicator={false} />
											</Label>
											<Label
												className="border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex h-fit flex-1 cursor-pointer flex-col items-start justify-center rounded-md border px-4 py-3 text-center text-sm transition-[color,box-shadow] duration-150 outline-none has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 motion-reduce:transition-none"
												htmlFor="yearly-20">
												<div className="flex w-full flex-col gap-1 text-left font-normal select-none">
													<div className="flex flex-1 justify-between">
														<span>Yearly</span>
														<Badge>Popular</Badge>
													</div>
													<span className="text-muted-foreground">19$/month</span>
												</div>
												<RadioGroupItem id="yearly-20" value="yearly" indicator={false} />
											</Label>
										</RadioGroup>
									)}
								/>
								<Label className="flex flex-col items-start gap-2 text-sm">
									Name on card{' '}
									<Input
										className="w-full text-sm"
										{...fullNameField}
										aria-invalid={!!form.formState.errors.fullName || undefined}
										type="text"
										placeholder="Name on your card"
										ref={(el) => {
											fullNameField.ref(el);
											maskitoRef(el);
										}}
									/>
								</Label>
								<div className="flex flex-col -space-y-px">
									<div className="w-full text-sm">
										<div className="relative">
											<Label className="flex flex-col items-start gap-2 text-sm *:[[data-slot=input]]:my-0">
												Card detail{' '}
												<Input
													className="peer mt-0 mb-0 w-full rounded-none rounded-t-md ps-12 text-sm focus-visible:z-10"
													id="card-number-input"
													{...cardNumberField}
													aria-invalid={!!form.formState.errors.cardNumber || undefined}
													type="text"
													placeholder="Your card number"
													ref={(el) => {
														cardNumberField.ref(el);
														maskitoRef2(el);
													}}
												/>
												<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-end justify-center ps-3 pb-2 peer-disabled:opacity-50">
													<div className="border-input flex h-4.5 w-6.5 items-center justify-center rounded-[3px] border">
														<svg
															width="18"
															height="11"
															viewBox="0 0 18 11"
															fill="none"
															xmlns="http://www.w3.org/2000/svg">
															<path
																d="M11.9121 0C14.7758 4.44529e-05 17.0977 2.25019 17.0977 5.02539C17.0974 7.80041 14.7757 10.0498 11.9121 10.0498C10.628 10.0498 9.45349 9.59689 8.54785 8.84766C7.64241 9.59637 6.46908 10.0497 5.18555 10.0498C2.32196 10.0498 0.000218043 7.80044 0 5.02539C0 2.25016 2.32182 0 5.18555 0C6.46881 7.36374e-05 7.64249 0.452743 8.54785 1.20117C9.45341 0.452226 10.6283 0 11.9121 0Z"
																fill="#ED0006"
															/>
															<path
																d="M11.9119 0C14.7756 0 17.0975 2.25016 17.0975 5.02539C17.0972 7.80044 14.7755 10.0498 11.9119 10.0498C10.6278 10.0498 9.45424 9.5959 8.54862 8.84668C9.6626 7.92509 10.3708 6.55604 10.3709 5.02539C10.3709 3.49432 9.66302 2.12382 8.54862 1.20215C9.45416 0.453216 10.6281 2.66463e-05 11.9119 0Z"
																fill="#F9A000"
															/>
															<path
																d="M8.54811 1.2019C9.66275 2.12358 10.3704 3.49388 10.3704 5.02515C10.3703 6.5562 9.66253 7.92577 8.54811 8.84741C7.43406 7.92577 6.72687 6.55591 6.72682 5.02515C6.72682 3.49417 7.43383 2.12357 8.54811 1.2019Z"
																fill="#FF5E00"
															/>
														</svg>
													</div>
												</div>
											</Label>
										</div>
									</div>
									<div className="flex w-full flex-row -space-x-px">
										<Input
											className="w-full flex-1 rounded-none rounded-bl-md text-sm focus-visible:z-10"
											{...expiryDateField}
											aria-invalid={!!form.formState.errors.expiryDate || undefined}
											type="text"
											placeholder="MM/YY"
											ref={(el) => {
												expiryDateField.ref(el);
												maskitoRef3(el);
											}}
										/>
										<Input
											className="w-full flex-1 rounded-none rounded-br-md text-sm focus-visible:z-10"
											{...cvcField}
											aria-invalid={!!form.formState.errors.cvc || undefined}
											type="text"
											placeholder="000"
											ref={(el) => {
												cvcField.ref(el);
												maskitoRef4(el);
											}}
										/>
									</div>
								</div>
							</div>
							<Button className="mt-4 w-full" type="submit" size="sm" disabled={isProcessing}>
								{isProcessing ? (
									<>
										<Spinner className="mr-2 size-4" /> Processing...
									</>
								) : (
									<>Checkout</>
								)}
							</Button>
						</form>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
