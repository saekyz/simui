import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';
import { MinusIcon } from 'lucide-react';
import { useState } from 'react';

export function Input42() {
	const [otpValue, setOtpValue] = useState<string>('');
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-42">
				OTP input double group
			</Label>
			<InputOTP
				containerClassName="mt-2"
				id="input-42"
				maxLength={6}
				className="disabled:cursor-not-allowed"
				value={otpValue}
				onChange={setOtpValue}>
				<InputOTPGroup className="flex items-center justify-center -space-x-px [&>[data-slot=input-otp-slot]]:first:rounded-l-md [&>[data-slot=input-otp-slot]]:last:rounded-r-md">
					<InputOTPSlot className="size-9 border" index={0} />
					<InputOTPSlot className="size-9 border" index={1} />
					<InputOTPSlot className="size-9 border" index={2} />
				</InputOTPGroup>
				<div className="text-muted-foreground/80">
					<MinusIcon className="size-4" aria-hidden="true" />
				</div>
				<InputOTPGroup className="flex items-center justify-center -space-x-px [&>[data-slot=input-otp-slot]]:first:rounded-l-md [&>[data-slot=input-otp-slot]]:last:rounded-r-md">
					<InputOTPSlot className="size-9 border" index={3} />
					<InputOTPSlot className="size-9 border" index={4} />
					<InputOTPSlot className="size-9 border" index={5} />
				</InputOTPGroup>
			</InputOTP>
		</div>
	);
}
