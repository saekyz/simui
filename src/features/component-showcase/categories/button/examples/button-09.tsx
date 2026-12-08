import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';

export function Button09() {
	return (
		<div>
			<Button className="group/btn09" size="sm">
				Next page{' '}
				<ArrowRightIcon className="transition-transform motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn09:translate-x-0.5" />
			</Button>
		</div>
	);
}
