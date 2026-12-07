import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';

export function Button20() {
	return (
		<div>
			<Button className="rounded-full" variant="outline" size="icon">
				<PlusIcon />
			</Button>
		</div>
	);
}
