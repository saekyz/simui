import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from 'lucide-react';

export function Button11() {
	return (
		<div>
			<Button size="sm">
				Options <ChevronDownIcon className="opacity-80" />
			</Button>
		</div>
	);
}
