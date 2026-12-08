import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { StarIcon } from 'lucide-react';
import { useState } from 'react';

const defaultStars = 699;

export function Button44() {
	const [stared, setStared] = useState<boolean>(false);
	const [animated, setAnimated] = useState<boolean>(false);
	const starCount = stared ? defaultStars + 1 : defaultStars;
	const starLabel = stared ? 'Unstar' : 'Star';
	function toggleStart(): void {
		setStared(!stared);
		setAnimated(true);
		setTimeout(() => {
			setAnimated(false);
		}, 300);
	}
	return (
		<div>
			<Button className="shadow-none focus-visible:z-10" size="sm" onClick={() => toggleStart()}>
				<StarIcon
					className={cn('mr-1 opacity-60 transition-all motion-reduce:transition-none', {
						'text-yellow-300 opacity-100': stared,
						'scale-115': animated,
					})}
				/>{' '}
				{starLabel} <span className="text-primary-foreground/60 ml-2 text-xs">{starCount}</span>
			</Button>
		</div>
	);
}
