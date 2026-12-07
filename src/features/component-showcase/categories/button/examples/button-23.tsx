import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function Button23() {
	const [open, setOpen] = useState<boolean>(false);
	function onOpen(): void {
		setOpen(!open);
	}
	return (
		<div>
			<Button className="group" variant="outline" size="icon" aria-expanded={open} onClick={() => onOpen()}>
				<svg
					className="pointer-events-none"
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					xmlns="http://www.w3.org/2000/svg">
					<path
						className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-315 motion-reduce:transition-none"
						d="M4 12L20 12"
					/>
					<path
						className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45 motion-reduce:transition-none"
						d="M4 12H20"
					/>
					<path
						className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-135 motion-reduce:transition-none"
						d="M4 12H20"
					/>
				</svg>
			</Button>
		</div>
	);
}
