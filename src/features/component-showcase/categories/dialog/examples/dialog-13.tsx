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
import { MailIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const defaultOtpValue = '1234';

export function Dialog13() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [otpValue, setOtpValue] = useState<string>('');
	const [countdown, setCountdown] = useState(60);
	const [isVerified, setIsVerified] = useState(false);
	const [isInvalidCode, setIsInvalidCode] = useState(false);
	const _intervalId: NodeJS.Timeout = undefined;
	const [_intervalId, setIntervalId] = useState<NodeJS.Timeout>(undefined);
	const isResendDisabled = countdown > 0;
	function otpChanged(event: string) {
		setOtpValue(event);
		if (otpValue.length === 0) {
			setIsVerified(false);
			return;
		}
		if (otpValue.length < 4) {
			setIsInvalidCode(false);
			return;
		}
	}
	function closeDialog(): void {
		setDialogOpen(false);
	}
	function submit() {
		if (otpValue === defaultOtpValue) {
			setIsVerified(true);
			setIsInvalidCode(false);
		} else {
			setIsVerified(false);
			setIsInvalidCode(true);
			setOtpValue('');
		}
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
					<Button id="dialog-13-button" variant="outline">
						Email OTP
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[400px]">
					<div className="flex flex-col items-center gap-4">
						<div className="flex size-12 shrink-0 items-center justify-center rounded-full border">
							<MailIcon className="size-6" />
						</div>
						{isVerified ? (
							<DialogHeader>
								<h2 className="mb-0 text-center text-lg font-semibold">Code verified!</h2>
								<DialogDescription className="text-center">Your code has been successfully verified.</DialogDescription>
							</DialogHeader>
						) : (
							<>
								<DialogHeader>
									<h2 className="mb-0 text-center text-lg font-semibold">Please check your email</h2>
									<DialogDescription className="text-center">We've sent a code to alan@siumui.dev</DialogDescription>
								</DialogHeader>
								<InputOTP
									length="4"
									inputClass="disabled:cursor-not-allowed"
									ngModel={otpValue}
									onChange={(event) => {
										otpChanged(event);
									}}>
									<InputOTPGroup className="flex items-center justify-center gap-2">
										<InputOTPSlot className="size-15 rounded-md border text-[40px]" index={0} />
										<InputOTPSlot className="size-15 rounded-md border text-[40px]" index={1} />
										<InputOTPSlot className="size-15 rounded-md border text-[40px]" index={2} />
										<InputOTPSlot className="size-15 rounded-md border text-[40px]" index={3} />
									</InputOTPGroup>
								</InputOTP>
								<span className="text-muted-foreground text-left text-xs">
									Didn't get a code?{' '}
									{isResendDisabled ? (
										<span className="text-muted-foreground cursor-not-allowed">Resend after {countdown}s</span>
									) : (
										<span className="hover:text-primary cursor-pointer hover:underline" onClick={() => resendOtp()}>
											Click to resend
										</span>
									)}
								</span>
								{isInvalidCode ? (
									<p className="text-muted-foreground mt-2 text-center text-xs">Invalid code. Please try again.</p>
								) : null}
							</>
						)}
					</div>
					<DialogFooter className="gap-3 sm:items-center sm:justify-center">
						{isVerified ? (
							<Button onClick={() => closeDialog()}>Close</Button>
						) : (
							<>
								<Button className="sm:flex-1" variant="outline" onClick={() => closeDialog()}>
									Close
								</Button>
								<Button className="sm:flex-1" disabled={otpValue.length < 4} onClick={() => submit()}>
									Verify
								</Button>
							</>
						)}
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
