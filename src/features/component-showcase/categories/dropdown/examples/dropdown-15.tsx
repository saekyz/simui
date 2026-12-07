import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MonitorCogIcon, MoonIcon, SunIcon, type LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Dropdown15() {
	const [themeValue, setThemeValue] = useState<'light' | 'dark' | 'system'>('light');
	const computedIcon: LucideIcon = (() => {
		switch (themeValue) {
			case 'light':
				return SunIcon;
			case 'dark':
				return MoonIcon;
			case 'system':
				return MonitorCogIcon;
		}
	})();
	return (
		<div>
			<div className="flex w-40 items-center justify-center">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" size="icon">
							{createElement(computedIcon, { className: 'size-4' })}
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-40" align="center">
						<DropdownMenuGroup>
							<DropdownMenuItem onSelect={() => setThemeValue('light')}>
								<SunIcon className="size-4" />
								<span>Light</span>
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => setThemeValue('dark')}>
								<MoonIcon className="size-4" />
								<span>Dark</span>
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => setThemeValue('system')}>
								<MonitorCogIcon className="size-4" />
								<span>System</span>
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</div>
	);
}
