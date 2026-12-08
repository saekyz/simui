import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CheckIcon, EyeIcon, EyeOffIcon, XIcon, type LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Input48() {
	const [visibility, setVisibility] = useState(false);
	const [passwordValue, setPasswordValue] = useState('');
	const computedIcon: LucideIcon = visibility ? EyeOffIcon : EyeIcon;
	const inputType: string = visibility ? 'text' : 'password';
	const strength = (() => {
		const requirements = [
			{ regex: /.{8,}/, text: 'At least 8 characters' },
			{ regex: /[0-9]/, text: 'At least 1 number' },
			{ regex: /[a-z]/, text: 'At least 1 lowercase letter' },
			{ regex: /[A-Z]/, text: 'At least 1 uppercase letter' },
		];
		return requirements.map((req) => ({
			met: req.regex.test(passwordValue),
			text: req.text,
		}));
	})();
	const score = strength.filter((req) => req.met).length;
	const strengthText = (() => {
		if (score === 0) {
			return 'Enter a password';
		}
		if (score <= 2) {
			return 'Weak password';
		}
		if (score === 3) {
			return 'Medium password';
		}
		return 'Strong password';
	})();
	const strengthColor = (() => {
		if (score === 0) {
			return 'bg-border';
		}
		if (score <= 1) {
			return 'bg-red-500';
		}
		if (score <= 2) {
			return 'bg-orange-500';
		}
		if (score === 3) {
			return 'bg-amber-500';
		}
		return 'bg-emerald-500';
	})();
	function handleUpdateVisibility(): void {
		setVisibility((v) => !v);
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-48">
				Input with end inline button
			</Label>
			<InputGroup>
				<InputGroupInput
					id="input-48"
					placeholder="Enter your password"
					value={passwordValue}
					onChange={(e) => setPasswordValue(e.target.value)}
					type={inputType}
				/>
				<InputGroupAddon align="inline-end">
					<InputGroupButton size="icon-xs" aria-controls="password" onClick={() => handleUpdateVisibility()}>
						{createElement(computedIcon, {})}
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
			<div
				className="bg-border mt-3 mb-4 h-1 w-full overflow-hidden rounded-full"
				role="progressbar"
				aria-label="Password strength"
				aria-valuemin={0}
				aria-valuemax={4}
				aria-valuenow={score}>
				<div className={cn('h-full', strengthColor, 'origin-left transition-transform duration-300 ease-out motion-reduce:transition-none')} style={{ transform: `scaleX(${score / 4})` }} />
			</div>
			<p className="mt-3 mb-2 text-sm">{strengthText}. Must contain:</p>
			<ul className="space-y-1.5" aria-label="Password requirements">
				{strength.map((str) => (
					<li key={str.text} className="flex items-center gap-2">
						{str.met ? (
							<CheckIcon className="size-4 text-emerald-500" />
						) : (
							<XIcon className="text-muted-foreground/80 size-4" />
						)}
						<span className={cn(str.met ? 'text-emerald-600' : 'text-muted-foreground', 'text-xs')}>
							{str.text} <span className="sr-only">{str.met ? ' - Requirement met' : ' - Requirement not met'}</span>
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}
