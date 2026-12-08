import { Button } from '@/components/ui/button';
import { SwatchBookIcon, UserIcon } from 'lucide-react';

export type ProfileSettingsTab = 'themes' | 'account';

export function ProfileSettingsNav({
	activeTab,
	onActiveTabChange,
}: {
	activeTab: ProfileSettingsTab;
	onActiveTabChange: (tab: ProfileSettingsTab) => void;
}) {
	return (
		<div className="flex h-full flex-col gap-1 rounded-xl px-2 py-4">
			<Button
				className="data-[state=active]:bg-accent justify-start"
				variant="ghost"
				data-state={activeTab === 'themes' ? 'active' : 'inactive'}
				onClick={() => onActiveTabChange('themes')}>
				<SwatchBookIcon className="size-4" /> Themes
			</Button>
			<Button
				className="data-[state=active]:bg-accent justify-start"
				variant="ghost"
				data-state={activeTab === 'account' ? 'active' : 'inactive'}
				onClick={() => onActiveTabChange('account')}>
				<UserIcon className="size-4" /> Account
			</Button>
		</div>
	);
}
