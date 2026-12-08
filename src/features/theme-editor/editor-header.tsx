import { Button } from '@/components/ui/button';
import { EditThemeButton } from '@/features/theme-editor/edit-theme-button';
import { ThemeAction } from '@/features/theme-editor/theme-action';
import { ThemeSelector } from '@/features/theme-editor/theme-selector';
import { isFreeUser } from '@core/models/user-role';
import { useAuthStore } from '@core/services/auth.store';
import { ZapIcon } from 'lucide-react';
import { Link } from 'react-router';

export function EditorHeader() {
	const authService = useAuthStore();
	const isFreePlan = isFreeUser(authService.user);
	return (
		<div className="border-b">
			<div className="bg-background flex h-full items-center justify-between gap-4 rounded-xl p-2">
				<div className="flex flex-1 items-center gap-2">
					<ThemeSelector />
					<EditThemeButton />
				</div>
				{isFreePlan ? (
					<Button className="gap-1" size="sm" asChild>
						<Link to="/pricing">
							<ZapIcon className="size-4 text-yellow-500" /> Upgrade
						</Link>
					</Button>
				) : null}
				<ThemeAction />
			</div>
		</div>
	);
}
