import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AuthenticationExample } from '@/features/theme-editor/authentication/authentication';
import { ColorPalettes } from '@/features/theme-editor/color-palettes';
import { OverviewExample } from '@/features/theme-editor/overview/overview';
import { PlaygroundExample } from '@/features/theme-editor/playground/playground';
import { TasksExample } from '@/features/theme-editor/tasks/tasks';
import { localStorageService } from '@core/services/local-storage.service';
import { STORAGE_KEYS } from '@shared/constants/storage-keys';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

export function EditorPreview() {
	const navigate = useNavigate();
	const location = useLocation();
	const fragment = location.hash.replace(/^#/, '');
	const [savedTab] = useState(() => localStorageService.getItem<string>(STORAGE_KEYS.THEME_EDITOR_TAB));
	const tab = fragment || savedTab || 'examples';

	useEffect(() => {
		if (fragment) localStorageService.setItem(STORAGE_KEYS.THEME_EDITOR_TAB, fragment);
	}, [fragment]);

	useEffect(() => {
		if (!fragment && savedTab && savedTab !== 'examples') {
			void navigate({ hash: savedTab }, { replace: true, preventScrollReset: true });
		}
		// Only on mount.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const selectTab = (value: string) => void navigate({ hash: value }, { preventScrollReset: true });
	return (
		<>
			<Tabs data-slot="editor-preview" className="size-full px-4 pt-2 pb-4" value={tab} onValueChange={selectTab}>
				<TabsList
					className="bg-background dark:[&>a]:bg-background [&>a]:text-muted-foreground [&>a]:data-[state=active]:text-primary [&>a]:hover:text-primary dark:[&>a]:data-[state=active]:bg-background [&>a]:cursor-pointer [&>a]:pr-0 [&>a]:data-[state=active]:shadow-none dark:[&>a]:data-[state=active]:border-none"
					aria-label="tabs example">
					<TabsTrigger value="examples" asChild>
						<Link to={{ hash: 'examples' }} preventScrollReset>
							Examples
						</Link>
					</TabsTrigger>
					<TabsTrigger value="tasks" asChild>
						<Link to={{ hash: 'tasks' }} preventScrollReset>
							Tasks
						</Link>
					</TabsTrigger>
					<TabsTrigger value="playground" asChild>
						<Link to={{ hash: 'playground' }} preventScrollReset>
							Playground
						</Link>
					</TabsTrigger>
					<TabsTrigger value="authentication" asChild>
						<Link to={{ hash: 'authentication' }} preventScrollReset>
							Authentication
						</Link>
					</TabsTrigger>
					<TabsTrigger value="colors" asChild>
						<Link to={{ hash: 'colors' }} preventScrollReset>
							Colors
						</Link>
					</TabsTrigger>
				</TabsList>
				<div className="relative h-full w-full overflow-auto rounded-xl border">
					<div className="absolute w-full">
						<TabsContent className="mt-0 p-4" value="examples">
							<OverviewExample />
						</TabsContent>
					</div>
					<TabsContent className="absolute mt-0 size-full p-4" value="tasks">
						<TasksExample />
					</TabsContent>
					<TabsContent className="mt-0 size-full p-4" value="playground">
						<PlaygroundExample />
					</TabsContent>
					<TabsContent className="mt-0 size-full p-4" value="authentication">
						<AuthenticationExample />
					</TabsContent>
					<div className="absolute w-full">
						<TabsContent className="mt-0 size-full p-4" value="colors">
							<ColorPalettes />
						</TabsContent>
					</div>
				</div>
			</Tabs>
		</>
	);
}
