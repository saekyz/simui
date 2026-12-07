import { Button } from '@/components/ui/button';
import { ArrowLeftIcon } from 'lucide-react';

export function Button08() {
	return (
		<div>
			<Button className="group" variant="ghost" size="sm">
				<ArrowLeftIcon /> Go back
			</Button>
		</div>
	);
}
