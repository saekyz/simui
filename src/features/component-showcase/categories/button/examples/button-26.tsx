import { Toggle } from '@/components/ui/toggle';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export function Button26() {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	function changeTheme(): void {
		setTheme(theme === 'light' ? 'dark' : 'light');
	}
	return (
		<div>
			<Toggle
				className="group data-[state=on]:hover:bg-muted size-9 data-[state=on]:bg-transparent"
				variant="outline"
				onClick={() => changeTheme()}>
				<SunIcon className="shrink-0 scale-95 opacity-0 transition-all group-data-[state=on]:scale-100 group-data-[state=on]:opacity-100 motion-reduce:transition-none" />
				<MoonIcon className="absolute shrink-0 scale-100 opacity-100 transition-all group-data-[state=on]:scale-95 group-data-[state=on]:opacity-0 motion-reduce:transition-none" />
			</Toggle>
		</div>
	);
}
