import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { EditThemeButton } from '@/features/theme-editor/edit-theme-button';
import { EditorHeader } from '@/features/theme-editor/editor-header';
import { EditorPreview } from '@/features/theme-editor/editor-preview';
import { ThemeAction } from '@/features/theme-editor/theme-action';
import { ThemeConfig } from '@/features/theme-editor/theme-config';
import { ThemeSelector } from '@/features/theme-editor/theme-selector';
import { cn } from '@/lib/utils';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import { useIsClient } from '@shared/components/client-only';
import { useEffect, useState } from 'react';
import { useBlocker } from 'react-router';

/** Asks before leaving the page while a saved theme has unsaved edits. */
function useUnsavedChangesGuard() {
	const hasUnsaved = useThemeStorageStore((s) => s.editMode !== null && s.hasUnsavedChanges);
	const blocker = useBlocker(hasUnsaved);

	useEffect(() => {
		if (blocker.state !== 'blocked') return;
		if (confirm('You have unsaved changes. Do you want to leave without saving?')) blocker.proceed();
		else blocker.reset();
	}, [blocker]);

	useEffect(() => {
		if (!hasUnsaved) return;
		const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
		window.addEventListener('beforeunload', onBeforeUnload);
		return () => window.removeEventListener('beforeunload', onBeforeUnload);
	}, [hasUnsaved]);
}

export function ThemeEditorPage() {
	const [selectedTab, setSelectedTab] = useState<'editor' | 'preview'>('editor');
	const isClient = useIsClient();
	useEffect(() => useThemeStorageStore.getState().init(), []);
	useUnsavedChangesGuard();
	if (!isClient) return <div className="flex size-full flex-1 py-2" />;
	return (
		<div className="flex size-full flex-1 py-2">
			<div className="hidden min-h-0 grow flex-col overflow-hidden rounded-xl border md:flex">
				<EditorHeader />
				<div className="relative flex min-h-0 w-full flex-1" id="editor-content">
					<ResizablePanelGroup direction="horizontal">
						{/* Angular rendered flex 20:50 (the second panel defaulted to 50), i.e. ~28.6% for the config panel. */}
						<ResizablePanel defaultSize={28.57} minSize={10} maxSize={30}>
							<ThemeConfig />
						</ResizablePanel>
						<ResizableHandle withHandle />
						<ResizablePanel defaultSize={71.43}>
							<EditorPreview />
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
						<ThemeSelector />
						<EditThemeButton />
					</div>
					<div className="flex-1" id="theme-config">
						<ThemeConfig />
					</div>
				</div>
				<div className={cn('flex flex-1 flex-col', selectedTab !== 'preview' && 'hidden')}>
					<div className="border-b p-2">
						<ThemeAction />
					</div>
					<div className="flex-1" id="editor-preview">
						<EditorPreview />
					</div>
				</div>
			</div>
		</div>
	);
}
