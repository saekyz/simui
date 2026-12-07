import { Button } from '@/components/ui/button';
import { ArrowRightIcon, MailIcon } from 'lucide-react';

export function Button10() {
	return (
		<div>
			<Button className="group/btn10" size="sm" variant="secondary">
				<MailIcon /> Subscribe{' '}
				<ArrowRightIcon className="transition-transform motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn10:translate-x-0.5" />
			</Button>
		</div>
	);
}
