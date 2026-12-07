import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CircleDotIcon, CircleIcon, SquareIcon, TriangleIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

export function Button52() {
	const [direction, setDirection] = useState<'up' | 'down' | 'right' | 'left' | 'center'>('center');
	function onMoveCircle(newDirection: 'up' | 'down' | 'right' | 'left' | 'center'): void {
		setDirection(newDirection);
	}
	return (
		<div>
			<div className="inline-grid w-fit grid-cols-3 gap-1">
				<Button
					className="col-start-2"
					variant="outline"
					size="icon"
					onMouseDown={() => onMoveCircle('up')}
					onMouseUp={() => onMoveCircle('center')}>
					<TriangleIcon className="size-4" />
				</Button>
				<Button
					className="col-start-1"
					variant="outline"
					size="icon"
					onMouseDown={() => onMoveCircle('left')}
					onMouseUp={() => onMoveCircle('center')}>
					<SquareIcon className="size-4" />
				</Button>
				<div className="flex items-center justify-center" aria-hidden="true">
					<CircleDotIcon
						className={cn('size-4 opacity-100 transition-all duration-200 motion-reduce:transition-none', {
							'translate-x-3': direction === 'right',
							'-translate-x-3': direction === 'left',
							'translate-y-3': direction === 'down',
							'-translate-y-3': direction === 'up',
							'translate-x-0 translate-y-0 opacity-60': direction === 'center',
						})}
					/>
				</div>
				<Button
					variant="outline"
					size="icon"
					onMouseDown={() => onMoveCircle('right')}
					onMouseUp={() => onMoveCircle('center')}>
					<CircleIcon className="size-4" />
				</Button>
				<Button
					className="col-start-2"
					variant="outline"
					size="icon"
					onMouseDown={() => onMoveCircle('down')}
					onMouseUp={() => onMoveCircle('center')}>
					<XIcon className="size-4" />
				</Button>
			</div>
		</div>
	);
}
