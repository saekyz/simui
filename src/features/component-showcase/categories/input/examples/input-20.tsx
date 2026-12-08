import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { EyeIcon, EyeOffIcon, type LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Input20() {
	const [visibility, setVisibility] = useState(false);
	const computedIcon: LucideIcon = visibility ? EyeOffIcon : EyeIcon;
	const inputType: string = visibility ? 'text' : 'password';
	function handleUpdateVisibility(): void {
		setVisibility((v) => !v);
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-20">
				Input with end inline button
			</Label>
			<InputGroup>
				<InputGroupInput
					className="[&::-ms-clear]:hidden [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden [&::-webkit-strong-password-auto-fill-button]:hidden"
					id="input-20"
					placeholder="Enter your password"
					type={inputType}
				/>
				<InputGroupAddon align="inline-end">
					<InputGroupButton
						aria-label="Send"
						title="Send"
						size="icon-xs"
						variant="ghost"
						onClick={() => handleUpdateVisibility()}>
						{createElement(computedIcon, {})}
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
