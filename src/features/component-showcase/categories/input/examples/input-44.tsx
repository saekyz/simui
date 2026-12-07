import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { type MaskitoOptions } from '@maskito/core';
import { CreditCardIcon } from 'lucide-react';

const creditCardMask: MaskitoOptions = {
	mask: [/\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/],
	overwriteMode: 'replace',
	preprocessors: [({ elementState, data }) => ({ elementState, data: data.replace(/\D/g, '') })],
};

export function Input44() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-44">
				Card number
			</Label>
			<InputGroup>
				<InputGroupInput id="input-44" type="text" placeholder="Card number" maskito={creditCardMask} />
				<InputGroupAddon align="inline-end">
					<InputGroupButton variant="ghost" size="icon-xs">
						<CreditCardIcon />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
