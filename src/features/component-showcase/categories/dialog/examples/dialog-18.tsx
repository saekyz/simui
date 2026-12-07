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
	// TODO inject: private readonly formBuilder = inject(FormBuilder);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);
	const form: FormGroup = formBuilder.group(
		{
			fullName: [
				'',
				{
					validators: Validators.required,
					updateOn: 'submit',
				},
			],
			cardNumber: [
				'',
				{
					validators: Validators.required,
					updateOn: 'submit',
				},
			],
			expiryDate: [
				'',
				{
					validators: Validators.required,
					updateOn: 'submit',
				},
			],
			isDefault: [false],
			cvc: [
				'',
				{
					validators: Validators.required,
					updateOn: 'submit',
				},
			],
		},
		{ updateOn: 'submit' },
	);
	const maskitoRef = useMaskito({ options: nameMask });
	const maskitoRef2 = useMaskito({ options: creditCardMask });
	const maskitoRef3 = useMaskito({ options: expiryDateMask });
	const maskitoRef4 = useMaskito({ options: cvcMask });
	function onSubmit(): void {
		if (form.valid) {
			setIsProcessing(true);
			setTimeout(() => {
				setIsProcessing(false);
				setDialogOpen(false);
			}, 2000);
		}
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
					<form onSubmit={() => onSubmit()}>
						<div className="flex flex-col gap-4">
							<Label className="flex flex-col items-start gap-2 text-sm">
								Name on card{' '}
								<Input
									className="h-9 w-full"
									formControlName="fullName"
									type="text"
									placeholder="Name on your card"
									ref={maskitoRef}
								/>
							</Label>
							<div className="w-full text-sm">
								<div className="relative">
									<Label className="flex flex-col items-start gap-2" htmlFor="card-number-input">
										Card number{' '}
										<Input
											className="peer h-9 w-full pe-9"
											id="card-number-input"
											formControlName="cardNumber"
											type="text"
											placeholder="Your card number"
											ref={maskitoRef2}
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
										formControlName="expiryDate"
										type="text"
										placeholder="MM/YY"
										ref={maskitoRef3}
									/>
								</Label>
								<Label className="flex flex-col items-start gap-2 text-sm">
									CVC{' '}
									<Input
										className="h-9 w-full [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
										formControlName="cvc"
										type="text"
										placeholder="000"
										ref={maskitoRef4}
									/>
								</Label>
							</div>
							<Label className="text-muted-foreground flex items-center gap-2 text-sm font-normal" htmlFor="is-default">
								<Checkbox className="border-input" id="is-default" formControlName="isDefault" /> Set as default payment
								method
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
