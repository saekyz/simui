import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { LockKeyholeIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Dialog32() {
	const [otpValue, setOtpValue] = useState<string>('');
	const [countdown, setCountdown] = useState(60);
	const _intervalId: NodeJS.Timeout = undefined;
	const [_intervalId, setIntervalId] = useState<NodeJS.Timeout>(undefined);
	const [open, setOpen] = useState(false);
	const isResendDisabled = countdown > 0;
	function resendCode(): void {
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
	}, []);
	return (
		<div>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">2FA</Button>
				</DialogTrigger>
				<DialogContent className="max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] gap-0 overflow-y-auto sm:max-w-lg">
					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-4">
							<div className="flex size-11 items-center justify-center rounded-lg border">
								<LockKeyholeIcon className="size-6" />
							</div>
							<div className="flex flex-col gap-1">
								<h2 className="text-lg leading-none font-semibold">Set up two-factor authentication</h2>
								<p className="text-muted-foreground text-sm">
									To authorize transactions, please scan this QR code with your Google Authenticator App and enter the
									verification code below.
								</p>
							</div>
						</div>
						<div className="bg-muted/50 relative flex h-48 items-center justify-center rounded-md">
							<div className="flex size-38 flex-col justify-center">
								<div className="flex flex-1 flex-row items-center justify-between">
									<div className="border-primary size-3 rounded-tl-[3px] border-t-2 border-l-2" />
									<div className="border-primary size-3 rounded-tr-[3px] border-t-2 border-r-2" />
								</div>
								<img className="mx-auto size-32 rounded-xs" src="assets/qr-code.jpg" alt="qr-code" />
								<div className="animate-scan-line via-primary/70 absolute left-0 h-1 w-full bg-linear-to-r from-transparent to-transparent" />
								<div className="flex h-3 flex-1 justify-between">
									<div className="border-primary size-3 rounded-bl-[3px] border-b-2 border-l-2" />
									<div className="border-primary size-3 rounded-br-[3px] border-r-2 border-b-2" />
								</div>
							</div>
						</div>
						<div className="flex flex-col items-center justify-center">
							<div className="flex w-full justify-start">
								<span className="text-secondary-foreground text-sm font-medium">Verification code</span>
							</div>
							<InputOTP
								className="mt-2"
								length="6"
								inputClass="disabled:cursor-not-allowed flex w-100"
								ngModel={otpValue}>
								<InputOTPGroup className="flex flex-1 items-center justify-center gap-2 text-lg">
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={0} />
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={1} />
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={2} />
									<span className="text-4xl sm:text-5xl">-</span>
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={3} />
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={4} />
									<InputOTPSlot className="size-12 rounded-md border text-4xl sm:size-16 sm:text-5xl" index={5} />
								</InputOTPGroup>
							</InputOTP>
							<div className="mt-1 flex w-full justify-start">
								<span className="text-muted-foreground text-sm">
									Didn't get a code?{' '}
									{isResendDisabled ? (
										<span className="text-muted-foreground">{countdown} seconds</span>
									) : (
										<span
											className="hover:text-primary text-muted-foreground cursor-pointer underline hover:no-underline"
											onClick={() => resendCode()}>
											Click to resend
										</span>
									)}
								</span>
							</div>
						</div>
						<div className="flex gap-2">
							<Button className="flex-1" variant="outline" size="sm" onClick={() => setOpen(false)}>
								Cancel
							</Button>
							<Button className="flex-1" size="sm" onClick={() => setOpen(false)}>
								Confirm
							</Button>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
