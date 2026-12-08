import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { type MaskitoOptions } from '@maskito/core';
import { useMaskito } from '@maskito/react';
import { CreditCardIcon, WalletIcon } from 'lucide-react';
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

export function Dialog18() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);
	const form = useForm({ defaultValues: { fullName: '', cardNumber: '', expiryDate: '', isDefault: false, cvc: '' } });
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
					<Button id="dialog-18-button" variant="outline">
						Card update
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[400px]">
					<div className="flex flex-col gap-2">
						<div className="flex size-11 items-center justify-center rounded-full border">
							<WalletIcon className="size-4" />
						</div>
						<div className="flex flex-col gap-1">
							<h2 className="text-lg leading-none font-semibold">Update your card</h2>
							<p className="text-muted-foreground text-sm">Your new card will replace your current card.</p>
						</div>
					</div>
					<form noValidate onSubmit={form.handleSubmit(() => onSubmit())}>
						<div className="flex flex-col gap-4">
							<Label className="flex flex-col items-start gap-2 text-sm">
								Name on card{' '}
								<Input
									className="h-9 w-full"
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
							<div className="w-full text-sm">
								<div className="relative">
									<Label className="flex flex-col items-start gap-2" htmlFor="card-number-input">
										Card number{' '}
										<Input
											className="peer h-9 w-full pe-9"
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
										<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 end-0 flex items-end justify-center pe-3 pb-2.5 peer-disabled:opacity-50">
											<CreditCardIcon className="size-4" />
										</div>
									</Label>
								</div>
							</div>
							<div className="flex gap-4">
								<Label className="flex flex-col items-start gap-2 text-sm">
									Expiry date{' '}
									<Input
										className="h-9 w-full"
										{...expiryDateField}
										aria-invalid={!!form.formState.errors.expiryDate || undefined}
										type="text"
										placeholder="MM/YY"
										ref={(el) => {
											expiryDateField.ref(el);
											maskitoRef3(el);
										}}
									/>
								</Label>
								<Label className="flex flex-col items-start gap-2 text-sm">
									CVC{' '}
									<Input
										className="h-9 w-full [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
										{...cvcField}
										aria-invalid={!!form.formState.errors.cvc || undefined}
										type="text"
										placeholder="000"
										ref={(el) => {
											cvcField.ref(el);
											maskitoRef4(el);
										}}
									/>
								</Label>
							</div>
							<Label className="text-muted-foreground flex items-center gap-2 text-sm font-normal" htmlFor="is-default">
								<Controller
									control={form.control}
									name="isDefault"
									render={({ field }) => (
										<Checkbox
											className="border-input"
											id="is-default"
											checked={field.value}
											onCheckedChange={field.onChange}
										/>
									)}
								/>{' '}
								Set as default payment method
							</Label>
							<Button type="submit" disabled={isProcessing}>
								{isProcessing ? (
									<>
										<Spinner className="mr-2 size-4" /> Processing...
									</>
								) : (
									<>Update card</>
								)}
							</Button>
						</div>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}
