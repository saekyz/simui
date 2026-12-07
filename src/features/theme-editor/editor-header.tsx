import { Button } from '@/components/ui/button';
import { ZapIcon } from 'lucide-react';

export function EditorHeader() {
	// TODO inject: private readonly authService = inject(AuthService);
	const isFreePlan = isFreeUser(authService.currentUser());
	return (
		<div className="border-b">
			<div className="bg-background flex h-full items-center justify-between gap-4 rounded-xl p-2">
				<div className="flex flex-1 items-center gap-2">
					<app-theme-selector />
					<sim-edit-theme-button />
				</div>
				{isFreePlan ? (
					<Button className="gap-1" size="sm" asChild>
						<a to="/pricing">
							<ZapIcon className="size-4 text-yellow-500" /> Upgrade
						</a>
					</Button>
				) : null}
				<sim-theme-action />
			</div>
		</div>
	);
}
