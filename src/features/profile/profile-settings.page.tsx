import { useState } from 'react';
import { ProfileAccountSettings } from './components/profile-account-settings';
import { ProfileSettingsNav, type ProfileSettingsTab } from './components/profile-settings-nav';
import { ProfileThemesSettings } from './components/profile-themes-settings';

export function ProfileSettingsPage() {
	const [activeTab, setActiveTab] = useState<ProfileSettingsTab>('themes');
	return (
		<div className="mx-auto flex size-full max-w-7xl flex-1 py-2">
			<div className="min-h-0 grow grid-cols-[250px_auto] overflow-hidden md:grid">
				<ProfileSettingsNav activeTab={activeTab} onActiveTabChange={setActiveTab} />
				<div className="flex min-h-0 flex-col gap-1 pt-4">
					{activeTab === 'themes' ? <ProfileThemesSettings /> : <ProfileAccountSettings />}
				</div>
			</div>
		</div>
	);
}
