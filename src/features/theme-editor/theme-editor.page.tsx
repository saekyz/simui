import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function ThemeEditorPage() {
	const [selectedTab, setSelectedTab] = useState<'editor' | 'preview'>('editor');
	return (
		<div className="flex size-full flex-1 py-2">
			<div className="hidden min-h-0 grow flex-col overflow-hidden rounded-xl border md:flex">
				<app-editor-header />
				<div className="relative flex min-h-0 w-full flex-1" id="editor-content">
					<ResizablePanelGroup>
						<ResizablePanel defaultSize={20} minSize={10} maxSize={30}>
							<sim-theme-config />
						</ResizablePanel>
						<ResizableHandle withHandle="true" />
						<ResizablePanel>
							<app-editor-preview />
						</ResizablePanel>
					</ResizablePanelGroup>
				</div>
			</div>
			<div className="flex min-h-0 grow flex-col overflow-hidden rounded-xl border md:hidden">
				<div className="bg-muted flex w-full gap-1 border-b p-1">
					<Button
						className={cn('flex-1 opacity-50', {
							'bg-background hover:bg-background opacity-100': selectedTab === 'editor',
						})}
						variant="outline"
						onClick={() => setSelectedTab('editor')}>
						Editor
					</Button>
					<Button
						className={cn('flex-1 opacity-50', {
							'bg-background hover:bg-background opacity-100': selectedTab === 'preview',
						})}
						variant="outline"
						onClick={() => setSelectedTab('preview')}>
						Preview
					</Button>
				</div>
				<div className={cn('flex flex-1 flex-col', selectedTab !== 'editor' && 'hidden')}>
					<div className="flex w-full gap-2 border-b p-2">
						<app-theme-selector />
						<sim-edit-theme-button />
					</div>
					<div className="flex-1" id="theme-config">
						<sim-theme-config />
					</div>
				</div>
				<div className={cn('flex flex-1 flex-col', selectedTab !== 'preview' && 'hidden')}>
					<div className="border-b p-2">
						<sim-theme-action />
					</div>
					<div className="flex-1" id="editor-preview">
						<app-editor-preview />
					</div>
				</div>
			</div>
		</div>
	);
}
