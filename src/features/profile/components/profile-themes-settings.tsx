import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { PencilIcon, SearchIcon, SwatchBookIcon, TrashIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export function ProfileThemesSettings() {
	// TODO inject: private readonly themeStorageService = inject(ThemeStorageService);
	// TODO inject: private readonly router = inject(Router);
	const deleteThemeDialogRef = useRef<HTMLElement>(null);
	const [searchTerm, setSearchTerm] = useState('');
	const themes = themeStorageService.themePresets();
	const savedThemes = themes.filter((theme) => theme.source === 'SAVED');
	const customThemes = (() => {
		const searchTerm = searchTerm.toLowerCase().trim();
		return searchTerm ? savedThemes.filter((theme) => theme.label?.toLowerCase().includes(searchTerm)) : savedThemes;
	})();
	function editTheme(theme: ThemePreset): void {
		themeStorageService.selectTheme(theme);
		themeStorageService.enterEditMode(theme);
		router.navigate(['/theme-editor']);
	}
	function createTheme(): void {
		router.navigate(['/theme-editor']);
	}
	return (
		<div className="flex min-h-0 flex-1 flex-col gap-1">
			<div className="flex">
				<InputGroup className="max-w-[300px]">
					<InputGroupInput
						placeholder="Search your theme..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
					/>
					<InputGroupAddon>
						<SearchIcon />
					</InputGroupAddon>
				</InputGroup>
			</div>
			<div className="relative size-full overflow-y-auto rounded-md border">
				<div className="absolute grid w-full grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
					{customThemes.map((theme, index) => (
						<Card
							key={theme.id}
							className="border-input hover:border-muted-foreground/30 flex flex-row justify-between gap-3 p-3 shadow-none">
							<div className="flex flex-col items-start justify-between">
								<p className="text-muted-foreground px-[3px] text-xs">
									{/* TODO pipe historyDate */ historyDatePipe(theme.createdAt ?? '')}
								</p>
								<sim-theme-color-preview preset={theme} />
							</div>
							<div className="flex flex-col items-end gap-1">
								<Button variant="ghost" size="icon-sm" onClick={() => editTheme(theme)}>
									<PencilIcon className="text-muted-foreground size-4" />
								</Button>
								<Button
									className="group hover:bg-destructive/5"
									variant="ghost"
									size="icon-sm"
									onClick={() => deleteThemeDialogRef.current.open(theme)}>
									<TrashIcon className="text-muted-foreground group-hover:text-destructive size-4" />
								</Button>
							</div>
						</Card>
					))}
				</div>
				{savedThemes.length === 0 ? (
					<Empty className="size-full">
						<EmptyHeader>
							<EmptyMedia variant="icon">
								<SwatchBookIcon />
							</EmptyMedia>
							<EmptyTitle>No Themes Yet</EmptyTitle>
							<EmptyDescription>Create your first custom theme to personalize your experience.</EmptyDescription>
						</EmptyHeader>
						<EmptyContent>
							<Button onClick={() => createTheme()}>Add new theme</Button>
						</EmptyContent>
					</Empty>
				) : null}
			</div>
			<sim-delete-theme-dialog ref={deleteThemeDialogRef} />
		</div>
	);
}
