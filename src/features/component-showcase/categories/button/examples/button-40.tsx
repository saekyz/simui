import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ThumbsUpIcon } from 'lucide-react';
import { useState } from 'react';

export function Button40() {
	const [liked, setLiked] = useState<boolean>(false);
	const [animate, setAnimate] = useState<boolean>(false);
	const likeCount: number = liked ? 86 : 85;
	const likeLabel: string = liked ? 'Liked' : 'Like';
	function onPressLike(): void {
		setLiked(!liked);
		setAnimate(true);
		setTimeout(() => {
			setAnimate(false);
		}, 300);
	}
	return (
		<div>
			<Button
				className={cn('relative pe-12', { 'border-sky-600! dark:border-sky-400': liked })}
				size="sm"
				variant="outline"
				onClick={() => onPressLike()}>
				<div className="flex items-center">
					<ThumbsUpIcon
						className={cn('mr-2 transition-transform duration-150 motion-reduce:transition-none', {
							'text-sky-800 dark:text-sky-600': liked,
							'scale-115': animate,
						})}
					/>
					<span className={cn({ 'text-sky-800 dark:text-sky-600': liked })}>{likeLabel}</span>
					<span
						className={cn(
							'text-muted-foreground pointer-events-none absolute inset-y-0 end-0 flex w-9 items-center justify-center border-l text-xs',
							{ 'border-sky-600 text-sky-800 dark:text-sky-600': liked },
						)}>
						{likeCount}
					</span>
				</div>
			</Button>
		</div>
	);
}
