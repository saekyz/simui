import { Button } from '@/components/ui/button';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Button49() {
	const [isShow, setIsShow] = useState<boolean>(false);
	const buttonLabel = isShow ? 'Show less' : 'Show more';
	const buttonIcon = isShow ? ChevronUpIcon : ChevronDownIcon;
	function toggle(): void {
		setIsShow(!isShow);
	}
	return (
		<div>
			<Button variant="ghost" onClick={() => toggle()}>
				{buttonLabel} {createElement(buttonIcon, {})}
			</Button>
		</div>
	);
}
