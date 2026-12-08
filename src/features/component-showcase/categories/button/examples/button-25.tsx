import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BellIcon } from 'lucide-react';
import { useState } from 'react';

export function Button25() {
	const [unreadMessageCount, setUnreadMessageCount] = useState<number>(8);
	function markAsRead(): void {
		setUnreadMessageCount(0);
	}
	return (
		<div>
			<Button className="relative" variant="outline" size="icon" onClick={() => markAsRead()}>
				<BellIcon />
				{unreadMessageCount > 0 ? (
					<Badge
						className="absolute -top-2 left-full flex min-w-5 -translate-x-1/2 items-center justify-center px-1 py-px"
						variant="destructive">
						{unreadMessageCount}
					</Badge>
				) : null}
			</Button>
		</div>
	);
}
