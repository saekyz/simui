import { codeLoaderService } from '@core/services/code-loader.service';
import { useRegistryVersion } from '@core/services/registry-version.store';
import { SEO_SITE_ORIGIN } from '@core/services/seo.constants';
import { useEffect, useState } from 'react';

export type SourceStatus =
	'idle' | 'manifest-loading' | 'manifest-error' | 'loading' | 'ready' | 'error' | 'unavailable';

/** shadcn CLI install command for a registry item of the given release. */
export function getInstallCommand(componentId: string, version: string | null | undefined): string {
	return version ? `npx shadcn@latest add ${SEO_SITE_ORIGIN}/r/${version}/${componentId}.json` : '';
}

const codeByRegistryKey = new Map<string, string>();

/** Loads the published source of a component for the selected registry version. */
export function useComponentSource(componentId: string | null | undefined, enabled: boolean) {
	const registry = useRegistryVersion();
	const version = registry.selectedVersion;
	const available = !!componentId && registry.isReady && registry.isComponentAvailable(componentId);
	const [state, setState] = useState<{ key: string | null; status: SourceStatus; code: string }>({
		key: null,
		status: 'idle',
		code: '',
	});

	let derived: { status: SourceStatus; code: string; key: string | null };
	if (!enabled) derived = { status: 'idle', code: '', key: null };
	else if (registry.status === 'loading') derived = { status: 'manifest-loading', code: '', key: null };
	else if (registry.status === 'error' || !version) derived = { status: 'manifest-error', code: '', key: null };
	else if (!componentId || !available) derived = { status: 'unavailable', code: '', key: null };
	else {
		const key = `${version}:${componentId}`;
		const cached = codeByRegistryKey.get(key);
		if (cached !== undefined) derived = { status: 'ready', code: cached, key };
		else if (state.key === key) derived = state;
		else derived = { status: 'loading', code: '', key };
	}

	const requestKey = derived.status === 'loading' ? derived.key : null;
	useEffect(() => {
		if (!requestKey || !version || !componentId) return;
		let active = true;
		setState({ key: requestKey, status: 'loading', code: '' });
		codeLoaderService
			.loadComponentCode(version, componentId)
			.then((code) => {
				codeByRegistryKey.set(requestKey, code);
				if (active) setState({ key: requestKey, status: 'ready', code });
			})
			.catch(() => {
				if (active) setState({ key: requestKey, status: 'error', code: '' });
			});
		return () => {
			active = false;
		};
	}, [requestKey, version, componentId]);

	return {
		status: derived.status,
		code: derived.code,
		componentAvailable: available,
		installCommand: componentId ? getInstallCommand(componentId, version) : '',
		registry,
	};
}
