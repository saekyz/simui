import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';

export function Button21() {
	const [open, setOpen] = useState<boolean>(false);
	function onOpen() {
		setOpen(!open);
	}
	return (
		<div>
			<Button
				className="group rounded-full"
				variant="outline"
				size="icon"
				aria-expanded={open}
				onClick={() => onOpen()}>
				<PlusIcon className="transition-transform duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] group-aria-expanded:rotate-135 motion-reduce:transition-none" />
			</Button>
		</div>
	);
}
