import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface Tool {
	name: string;
	category: 'web' | 'file' | 'chat' | 'code' | 'people';
	description: string;
	isEnabled: boolean;
}

const CATEGORY_STYLE: Record<Tool['category'], { label: string; class: string }> = {
	web: { label: 'Web', class: 'text-green-500' },
	file: { label: 'Files', class: 'text-blue-500' },
	chat: { label: 'Chat', class: 'text-purple-500' },
	code: { label: 'Code', class: 'text-orange-500' },
	people: { label: 'People', class: 'text-pink-500' },
};

export function Card16() {
	const [tools, setTools] = useState<Tool[]>([
		{
			name: 'Web search',
			category: 'web',
			description: 'Live results from Google, DuckDuckGo, Brave',
			isEnabled: true,
		},
		{
			name: 'File system',
			category: 'file',
			description: 'Read, write, and edit files in your workspace',
			isEnabled: true,
		},
		{ name: 'Google Drive', category: 'file', description: 'Search and open Drive documents', isEnabled: true },
		{ name: 'Gmail', category: 'chat', description: 'Draft, read, and reply to email threads', isEnabled: true },
		{ name: 'Contacts', category: 'people', description: 'Look up people by name, email, or org', isEnabled: true },
		{
			name: 'Browser',
			category: 'web',
			description: 'Open URLs, extract page content, take screenshots',
			isEnabled: false,
		},
		{ name: 'Slack', category: 'chat', description: 'Read channels, send messages, search history', isEnabled: false },
		{
			name: 'Code editor',
			category: 'code',
			description: 'Run codemods and refactors against your repo',
			isEnabled: false,
		},
		{ name: 'Shell', category: 'code', description: 'Execute shell commands with confirmation', isEnabled: false },
	]);
	const [enteredTools, setEnteredTools] = useState<Set<string>>(new Set());
	const enabledTools = tools.filter((t) => t.isEnabled);
	const availableTools = tools.filter((t) => !t.isEnabled);
	function toolRowClass(toolName: string): string {
		const base =
			'group/enabled-item border-border flex items-center gap-4 border-b border-dashed py-3 select-none last:border-b-0';
		return enteredTools.has(toolName) ? base + ' animate-in fade-in-0 slide-in-from-top-1.5 duration-200' : base;
	}
	function categoryStyle(category: Tool['category']) {
		return CATEGORY_STYLE[category];
	}
	function toggle(tool: Tool): void {
		setTools((tools) => tools.map((t) => (t.name === tool.name ? { ...t, isEnabled: !t.isEnabled } : t)));
		setEnteredTools((s) => new Set([...s, tool.name]));
		setTimeout(() => {
			setEnteredTools((s) => {
				const n = new Set(s);
				n.delete(tool.name);
				return n;
			});
		}, 250);
	}
	function enableAll(): void {
		setTools((tools) => tools.map((t) => ({ ...t, isEnabled: true })));
	}
	function disableAll(): void {
		setTools((tools) => tools.map((t) => ({ ...t, isEnabled: false })));
	}
	return (
		<div className="w-full">
			<section className="bg-muted flex w-full flex-col gap-4 rounded-4xl p-1.5 py-0 shadow-none">
				<CardHeader className="flex flex-row items-center justify-between px-6 pt-4">
					<div className="flex items-center gap-2">
						<CardTitle>Tools</CardTitle>
						<Badge className="text-muted-foreground" variant="outline">
							{enabledTools.length} / {tools.length}
						</Badge>
					</div>
					{availableTools.length === 0 ? (
						<Button variant="outline" size="sm" onClick={() => disableAll()}>
							Disable all
						</Button>
					) : (
						<Button variant="outline" size="sm" onClick={() => enableAll()}>
							Enable all
						</Button>
					)}
				</CardHeader>
				<Card className="ring-background! w-full rounded-3xl py-4">
					<CardContent>
						<div className="text-muted-foreground mb-2">ENABLED</div>
						{enabledTools.length ? (
							enabledTools.map((tool, index) => (
								<div key={tool.name} className={cn(toolRowClass(tool.name))} onClick={() => toggle(tool)}>
									<div className="flex items-center gap-2">
										<div className="size-2 shrink-0 rounded-full bg-emerald-500" />
										<span>{tool.name}</span>
										<span className={cn('text-xs font-medium', categoryStyle(tool.category).class)}>
											{categoryStyle(tool.category).label}
										</span>
									</div>
									<p className="text-muted-foreground min-w-0 flex-1 truncate text-right text-sm">{tool.description}</p>
									<button className="text-muted-foreground/50 group-hover/enabled-item:text-red-500">Remove</button>
								</div>
							))
						) : (
							<div className="text-muted-foreground py-3">Nothing enabled. Add a tool from below.</div>
						)}
						<div className="text-muted-foreground mt-6 mb-2">AVAILABLE</div>
						{availableTools.length ? (
							availableTools.map((tool, index) => (
								<div key={tool.name} className={cn(toolRowClass(tool.name))} onClick={() => toggle(tool)}>
									<div className="flex items-center gap-2">
										<div className="bg-muted-foreground/30 size-2 shrink-0 rounded-full" />
										<span>{tool.name}</span>
										<span className={cn('text-xs font-medium', categoryStyle(tool.category).class)}>
											{categoryStyle(tool.category).label}
										</span>
									</div>
									<p className="text-muted-foreground/70 min-w-0 flex-1 truncate text-right text-sm">
										{tool.description}
									</p>
									<button className="text-muted-foreground/40 group-hover/enabled-item:text-primary">Add</button>
								</div>
							))
						) : (
							<div className="text-muted-foreground py-3">Everything is enabled.</div>
						)}
					</CardContent>
				</Card>
				<CardFooter className="bg-muted flex flex-row items-center justify-between px-6 pb-4">
					<span className="flex items-center gap-1 text-sm">
						{enabledTools.length} <span className="text-muted-foreground">of</span> {tools.length}{' '}
						<span className="text-muted-foreground">tools enabled</span>
					</span>
					<span className="text-muted-foreground flex items-center gap-1 text-xs">Tap any tool to move it</span>
				</CardFooter>
			</section>
		</div>
	);
}
