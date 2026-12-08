import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useState } from 'react';

export function Button34() {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	function _changeTheme(): void {
		setTheme(theme === 'light' ? 'dark' : 'light');
	}
	return (
		<div>
			<ToggleGroup type="single" variant="outline">
				<ToggleGroupItem value="left" variant="outline">
					Left
				</ToggleGroupItem>
				<ToggleGroupItem value="top" variant="outline">
					Center
				</ToggleGroupItem>
				<ToggleGroupItem value="right" variant="outline">
					Right
				</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
}
