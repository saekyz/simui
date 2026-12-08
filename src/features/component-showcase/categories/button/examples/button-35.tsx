import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useState } from 'react';

export function Button35() {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	function _changeTheme(): void {
		setTheme(theme === 'light' ? 'dark' : 'light');
	}
	return (
		<div className="w-full max-w-[300px]">
			<ToggleGroup type="single" className="flex w-full" variant="outline">
				<ToggleGroupItem className="flex-1" value="left" variant="outline">
					Left
				</ToggleGroupItem>
				<ToggleGroupItem className="flex-1" value="top" variant="outline" data-variant="outline">
					Center
				</ToggleGroupItem>
				<ToggleGroupItem className="flex-1" value="right" variant="outline" data-variant="outline">
					Right
				</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
}
