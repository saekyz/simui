import { Button } from '@/components/ui/button';
import { TrashIcon } from 'lucide-react';

export function Button02() {
	return (
		<div>
			<Button variant="destructive" size="sm">
				<TrashIcon /> Delete
			</Button>
		</div>
	);
}
