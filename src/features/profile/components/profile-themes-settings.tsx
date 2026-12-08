import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { DeleteThemeDialog } from '@/features/profile/components/delete-theme-dialog';
import { PresetColorPreview } from '@/features/theme-editor/preset-color-preview';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ThemePreset } from '@shared/types/theme';
import { formatHistoryDate } from '@shared/utils/formatters';
import { PencilIcon, SearchIcon, SwatchBookIcon, TrashIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export function ProfileThemesSettings() {
	const themeStorageService = useThemeStorageStore();
	const navigate = useNavigate();
	const [themeToDelete, setThemeToDelete] = useState<ThemePreset | null>(null);
	useEffect(() => themeStorageService.init(), [themeStorageService]);
	const [searchTerm, setSearchTerm] = useState('');
	const themes = themeStorageService.themePresets;
	const savedThemes = themes.filter((theme) => theme.source === 'SAVED');
	const customThemes = (() => {
		const term = searchTerm.toLowerCase().trim();
		return term ? savedThemes.filter((theme) => theme.label?.toLowerCase().includes(term)) : savedThemes;
	})();
	function editTheme(theme: ThemePreset): void {
		themeStorageService.selectTheme(theme);
		themeStorageService.enterEditMode(theme);
		navigate('/theme-editor');
	}
	function createTheme(): void {
		navigate('/theme-editor');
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
					{customThemes.map((theme) => (
						<Card
							key={theme.id}
							className="border-input hover:border-muted-foreground/30 flex flex-row justify-between gap-3 p-3 shadow-none">
							<div className="flex flex-col items-start justify-between">
								<p className="text-muted-foreground px-[3px] text-xs">{formatHistoryDate(theme.createdAt ?? '')}</p>
								<PresetColorPreview preset={theme} />
							</div>
							<div className="flex flex-col items-end gap-1">
								<Button variant="ghost" size="icon-sm" onClick={() => editTheme(theme)}>
									<PencilIcon className="text-muted-foreground size-4" />
								</Button>
								<Button
									className="group hover:bg-destructive/5"
									variant="ghost"
									size="icon-sm"
									onClick={() => setThemeToDelete(theme)}>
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
			<DeleteThemeDialog theme={themeToDelete} onClose={() => setThemeToDelete(null)} />
		</div>
	);
}
