import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEffect, useState } from 'react';

export function EditorPreview() {
	// TODO inject: private readonly _router = inject(Router);
	// TODO inject: private readonly _route = inject(ActivatedRoute);
	// TODO inject: private readonly _localStorageService = inject(LocalStorageService);
	const [tab, setTab] = useState('examples');
	useEffect(() => {
		_route.fragment.subscribe((fragment) => {
			if (fragment) {
				setTab(fragment);
				_localStorageService.setItem(STORAGE_KEYS.THEME_EDITOR_TAB, fragment);
			} else {
				const savedTab = _localStorageService.getItem<string>(STORAGE_KEYS.THEME_EDITOR_TAB);
				if (savedTab) {
					setTab(savedTab);
				}
			}
		});
		const savedTab = _localStorageService.getItem<string>(STORAGE_KEYS.THEME_EDITOR_TAB);
		const currentFragment = _route.snapshot.fragment;
		if (!currentFragment && savedTab && savedTab !== 'examples') {
			_router.navigate([], { fragment: savedTab, relativeTo: _route });
		}
	}, []);
	return (
		<div>
			<Tabs className="size-full px-4 pt-2 pb-4" defaultValue={tab}>
				<TabsList
					className="bg-background dark:[&>a]:bg-background [&>a]:text-muted-foreground [&>a]:data-[state=active]:text-primary [&>a]:hover:text-primary dark:[&>a]:data-[state=active]:bg-background [&>a]:cursor-pointer [&>a]:pr-0 [&>a]:data-[state=active]:shadow-none dark:[&>a]:data-[state=active]:border-none"
					aria-label="tabs example">
					<TabsTrigger value="examples" to="." fragment="examples">
						Examples
					</TabsTrigger>
					<TabsTrigger value="tasks" to="." fragment="tasks">
						Tasks
					</TabsTrigger>
					<TabsTrigger value="playground" to="." fragment="playground">
						Playground
					</TabsTrigger>
					<TabsTrigger value="authentication" to="." fragment="authentication">
						Authentication
					</TabsTrigger>
					<TabsTrigger value="colors" to="." fragment="colors">
						Colors
					</TabsTrigger>
				</TabsList>
				<div className="relative h-full w-full overflow-auto rounded-xl border">
					<div className="absolute w-full">
						<TabsContent className="mt-0 p-4" value="examples">
							<app-overview-example />
						</TabsContent>
					</div>
					<TabsContent className="absolute mt-0 size-full p-4" value="tasks">
						<app-tasks-example />
					</TabsContent>
					<TabsContent className="mt-0 size-full p-4" value="playground">
						<app-playground-example />
					</TabsContent>
					<TabsContent className="mt-0 size-full p-4" value="authentication">
						<app-authentication-example />
					</TabsContent>
					<div className="absolute w-full">
						<TabsContent className="mt-0 size-full p-4" value="colors">
							<sim-color-palettes />
						</TabsContent>
					</div>
				</div>
			</Tabs>
		</div>
	);
}
