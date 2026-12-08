import { Button } from '@/components/ui/button';
import { EditorColorConfig } from '@/features/theme-editor/editor-color-config';
import { ThemeLayout } from '@/features/theme-editor/layout';
import { useState } from 'react';

export function ThemeConfig() {
	const [activeTab, setActiveTab] = useState<'colors' | 'layout'>('colors');
	return (
		<>
			<div className="flex size-full flex-col gap-0">
				<div
					className="before:bg-border relative flex h-auto w-full justify-start gap-0.5 bg-transparent p-0 pt-2 before:absolute before:inset-x-0 before:bottom-0 before:z-0 before:h-px [&>button]:mr-0 [&>button]:data-[state=active]:shadow-none"
					aria-label="tabs example">
					<Button
						className="bg-muted dark:data-[state=active]:bg-background data-[state=active]:bg-background data-[state=active]:border-b-background z-1 ml-4 flex-none overflow-hidden rounded-b-none px-3 py-2 shadow-none data-[state=active]:z-10 data-[state=active]:shadow-none"
						size="sm"
						variant="outline"
						data-state={activeTab === 'colors' ? 'active' : 'inactive'}
						onClick={() => setActiveTab('colors')}>
						Colors
					</Button>
					<Button
						className="bg-muted dark:data-[state=active]:bg-background data-[state=active]:bg-background data-[state=active]:border-b-background z-1 flex-none overflow-hidden rounded-b-none px-3 py-2 shadow-none data-[state=active]:z-10 data-[state=active]:shadow-none"
						size="sm"
						variant="outline"
						data-state={activeTab === 'layout' ? 'active' : 'inactive'}
						onClick={() => setActiveTab('layout')}>
						Layout
					</Button>
				</div>
				<div className="mt-0 flex-1">
					{activeTab === 'colors' ? <EditorColorConfig /> : activeTab === 'layout' ? <ThemeLayout /> : null}
				</div>
			</div>
		</>
	);
}
