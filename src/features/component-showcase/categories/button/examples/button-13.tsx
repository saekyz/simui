import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export function Button13() {
	return (
		<div>
			<Button disabled size="sm">
				<Spinner className="size-4" /> Saving...
			</Button>
		</div>
	);
}
