import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import { IconInfoCircle, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

export function InputGroupButtonExample() {
	const [_isFavorite, setIsFavorite] = useState(false);
	const _favoriteClass = _isFavorite ? '[&>svg]:fill-primary [&>svg]:stroke-primary' : '';
	function _toggleFavorite(): void {
		setIsFavorite((f) => !f);
	}
	return (
		<div>
			<InputGroup className="[--radius:9999px]">
				<InputGroupAddon>
					<InputGroupButton variant="secondary" size="icon-xs">
						<IconInfoCircle className="size-4" />
					</InputGroupButton>
				</InputGroupAddon>
				<InputGroupAddon className="text-muted-foreground pl-1.5">https://</InputGroupAddon>
				<InputGroupInput id="input-secure-19" />
				<InputGroupAddon align="inline-end">
					<InputGroupButton size="icon-xs" onClick={() => _toggleFavorite()}>
						<IconStar className={cn('size-4', _favoriteClass)} />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
