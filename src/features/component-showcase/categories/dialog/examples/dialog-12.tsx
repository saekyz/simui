import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { useEffect, useState } from 'react';

const defaultOtpValue = '1234';

export function Dialog12() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [otpValue, setOtpValue] = useState<string>('');
	const [countdown, setCountdown] = useState(60);
	const [isVerified, setIsVerified] = useState(false);
	const [isInvalidCode, setIsInvalidCode] = useState(false);
	const _intervalId: NodeJS.Timeout = undefined;
	const [_intervalId, setIntervalId] = useState<NodeJS.Timeout>(undefined);
	const isResendDisabled = countdown > 0;
	function otpChanged(event: string): void {
		setOtpValue(event);
		// Reset validation state when input is empty
		if (event.length === 0) {
			setIsVerified(false);
			return;
		}
		// When code is not yet complete
		if (event.length < 4) {
			setIsInvalidCode(false);
			return;
		}
		// Handle completed OTP entry
		if (event === defaultOtpValue) {
			setIsVerified(true);
			setIsInvalidCode(false);
		} else {
			setIsVerified(false);
			setIsInvalidCode(true);
			setOtpValue('');
		}
	}
	function closeDialog(): void {
		setDialogOpen(false);
	}
	function resendCode(): void {
		resetCountdown();
	}
	function resendOtp(): void {
		resetCountdown();
	}
	function resetCountdown(): void {
		setCountdown(60);
		startCountdown();
	}
	function startCountdown(): void {
		stopCountdown();
		setIntervalId(
			setInterval(() => {
				setCountdown((countdown) => Math.max(0, countdown - 1));
				if (countdown === 0) {
					stopCountdown();
				}
			}, 1000),
		);
	}
	function stopCountdown(): void {
		if (_intervalId) {
			clearInterval(_intervalId);
			setIntervalId(undefined);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => startCountdown());

		return () => {
			setOtpValue('');
			stopCountdown();
		};
	}, []);
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-12-button" variant="outline">
						OTP
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-3 sm:max-w-[400px]">
					<div className="flex flex-col items-center gap-1">
						<div className="flex size-9 shrink-0 items-center justify-center">
							<svg
								className="fill-primary"
								width="36"
								height="36"
								viewBox="0 0 36 36"
								xmlns="http://www.w3.org/2000/svg">
								<g clipPath="url(#clip0_380_1629)">
									<path
										fillRule="evenodd"
										clipRule="evenodd"
										d="M8.47059 9C3.79241 9 0 12.7722 0 17.4255C0 22.0788 3.79241 25.8511 8.47059 25.8511H27.5294C32.2076 25.8511 36 22.0788 36 17.4255C36 12.7722 32.2076 9 27.5294 9H8.47059ZM4.23529 17.4255C4.23529 15.0989 6.1315 13.2128 8.47059 13.2128H27.5294C29.8685 13.2128 31.7647 15.0989 31.7647 17.4255C31.7647 19.7521 29.8685 21.6383 27.5294 21.6383H8.47059C6.1315 21.6383 4.23529 19.7521 4.23529 17.4255ZM6.35294 17.4255C6.35294 16.2622 7.30104 15.3191 8.47059 15.3191H27.1444C28.3139 15.3191 29.2621 16.2622 29.2621 17.4255C29.2621 18.5889 28.3139 19.5319 27.1444 19.5319H8.47059C7.30104 19.5319 6.35294 18.5889 6.35294 17.4255Z"
										fill="currentColor"
									/>
								</g>
								<defs>
									<clipPath id="clip0_380_1629">
										<rect width="36" height="16.8511" fill="white" transform="translate(0 9)" />
									</clipPath>
								</defs>
							</svg>
						</div>
					</div>
					{isVerified ? (
						<DialogHeader>
							<h2 className="mb-0 text-center text-lg font-semibold">Code verified!</h2>
							<DialogDescription className="text-center">Your code has been successfully verified.</DialogDescription>
						</DialogHeader>
					) : (
						<>
							<DialogHeader>
								<h2 className="mb-0 text-center text-lg font-semibold">Enter confirmation code</h2>
								<DialogDescription className="text-center">
									Check your email and enter the code - Try {defaultOtpValue}
								</DialogDescription>
							</DialogHeader>
							<InputOTP
								className="mt-2"
								length="4"
								inputClass="disabled:cursor-not-allowed"
								ngModel={otpValue}
								onChange={(event) => {
									otpChanged(event);
								}}>
								<InputOTPGroup className="mx-auto flex items-center justify-center gap-2">
									<InputOTPSlot className="size-9 rounded-md border" index={0} />
									<InputOTPSlot className="size-9 rounded-md border" index={1} />
									<InputOTPSlot className="size-9 rounded-md border" index={2} />
									<InputOTPSlot className="size-9 rounded-md border" index={3} />
								</InputOTPGroup>
							</InputOTP>
							{isInvalidCode ? (
								<p className="text-muted-foreground mt-4 text-center text-xs">Invalid code. Please try again.</p>
							) : null}
						</>
					)}
					<DialogFooter className="gap-3 sm:items-center sm:justify-center sm:space-x-0">
						{isVerified ? (
							<Button className="h-9" onClick={() => closeDialog()}>
								Close
							</Button>
						) : (
							<Button
								className="h-9"
								type="submit"
								variant="link"
								disabled={isResendDisabled}
								onClick={() => resendCode()}>
								Resend code {countdown}s
							</Button>
						)}
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
