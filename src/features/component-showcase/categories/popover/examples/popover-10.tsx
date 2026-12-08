import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

interface CommandAction {
	label: string;
	shortcut: string;
}
const actions: CommandAction[] = [
	{ label: 'Open Settings', shortcut: '⌘ + ,' },
	{ label: 'New File', shortcut: '⌘ + N' },
	{ label: 'Save Project', shortcut: '⌘ + S' },
	{ label: 'Search Files', shortcut: '⌘ + P' },
	{ label: 'Toggle Sidebar', shortcut: '⌘ + B' },
];

export function Popover10() {
	const [query, setQuery] = useState('');
	const [open, setOpen] = useState(false);
	const filteredActions = (() => {
		const q = query.toLowerCase();
		return actions.filter((a) => a.label.toLowerCase().includes(q));
	})();
	function execute(action: CommandAction, ctx: { close: () => void }): void {
		ctx.close();
	}
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button variant="outline" size="sm">
						Command Palette
					</Button>
				</PopoverTrigger>
				<PopoverContent className="grid w-80 gap-3 p-3" sideOffset={5}>
					<Input
						className="w-full"
						type="text"
						placeholder="Type a command..."
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
					<ul className="grid max-h-56 overflow-y-auto text-sm">
						{filteredActions.map((action, index) => (
							<li
								key={index}
								className="hover:bg-muted flex cursor-pointer items-center justify-between rounded-md p-2 transition-colors motion-reduce:transition-none"
								onClick={() => execute(action, { close: () => setOpen(false) })}>
								<span>{action.label}</span>
								<kbd className="bg-muted rounded px-1 py-0.5 text-xs">{action.shortcut}</kbd>
							</li>
						))}
					</ul>
					{filteredActions.length === 0 ? (
						<p className="text-muted-foreground text-center text-xs">No commands found.</p>
					) : null}
				</PopoverContent>
			</Popover>
		</div>
	);
}
