import { STORAGE_KEYS } from '@shared/constants/storage-keys';
import {
	isExactRegistryVersion,
	type RegistryManifest,
	type RegistryRelease,
	validateRegistryManifest,
} from '@shared/types/registry-manifest';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { create } from 'zustand';
import { localStorageService } from './local-storage.service';

export type RegistryManifestStatus = 'loading' | 'ready' | 'error';

/** Query parameter that pins the registry version in shared links. */
export const REGISTRY_VERSION_QUERY_PARAM = 'registry';
const LEGACY_QUERY_PARAMS = ['spartan'];

interface RegistryVersionState {
	manifest: RegistryManifest | null;
	selectedVersion: string | null;
	status: RegistryManifestStatus;
	load: () => void;
	selectVersion: (version: string) => boolean;
	isPublishedVersion: (version: string) => boolean;
}

let loadStarted = false;

export const useRegistryVersionStore = create<RegistryVersionState>((set, get) => ({
	manifest: null,
	selectedVersion: null,
	status: 'loading',

	load: () => {
		if (loadStarted || typeof window === 'undefined') return;
		loadStarted = true;
		fetch('/registry/manifest.json')
			.then((response) => {
				if (!response.ok) throw new Error(String(response.status));
				return response.json();
			})
			.then((value: unknown) => {
				set({ manifest: validateRegistryManifest(value), status: 'ready' });
			})
			.catch(() => set({ manifest: null, selectedVersion: null, status: 'error' }));
	},

	selectVersion: (version) => {
		if (!get().isPublishedVersion(version)) return false;
		set({ selectedVersion: version });
		return true;
	},

	isPublishedVersion: (version) =>
		isExactRegistryVersion(version) && (get().manifest?.releases ?? []).some((release) => release.version === version),
}));

export function selectReleases(state: RegistryVersionState): RegistryRelease[] {
	return state.manifest?.releases ?? [];
}

export function selectSelectedRelease(state: RegistryVersionState): RegistryRelease | null {
	return state.manifest?.releases.find((release) => release.version === state.selectedVersion) ?? null;
}

export function isComponentAvailable(state: RegistryVersionState, componentId: string): boolean {
	return selectSelectedRelease(state)?.components.includes(componentId) ?? false;
}

/** Convenience hook exposing the derived registry state used by the UI. */
export function useRegistryVersion() {
	const state = useRegistryVersionStore();
	const releases = selectReleases(state);
	const selectedRelease = selectSelectedRelease(state);
	return {
		...state,
		releases,
		versions: releases.map((release) => release.version),
		selectedRelease,
		selectedComparison: state.manifest?.comparisons.find((c) => c.toVersion === state.selectedVersion) ?? null,
		isLoading: state.status === 'loading',
		isReady: state.status === 'ready',
		hasError: state.status === 'error',
		isComponentAvailable: (componentId: string) => isComponentAvailable(state, componentId),
	};
}

/**
 * Loads the manifest and keeps the selected version in sync with the `?registry=` query
 * parameter (which is consumed and removed from the URL, like the Angular `?spartan=`).
 */
export function useRegistryVersionSync(): void {
	const location = useLocation();
	const navigate = useNavigate();
	const status = useRegistryVersionStore((s) => s.status);

	useEffect(() => {
		useRegistryVersionStore.getState().load();
	}, []);

	useEffect(() => {
		if (status !== 'ready') return;
		const { manifest, selectedVersion, isPublishedVersion } = useRegistryVersionStore.getState();
		if (!manifest) return;

		const params = new URLSearchParams(location.search);
		const keys = [REGISTRY_VERSION_QUERY_PARAM, ...LEGACY_QUERY_PARAMS];
		const queryValue = keys.map((key) => params.get(key)).find((value) => value !== null) ?? null;
		const requested = queryValue && isPublishedVersion(queryValue) ? queryValue : null;
		const isFirst = selectedVersion === null;
		const next = requested ?? (!isFirst && isPublishedVersion(selectedVersion) ? selectedVersion : manifest.latest);

		if (isFirst) localStorageService.removeItem(STORAGE_KEYS.SPARTAN_REGISTRY_VERSION);
		if (next !== selectedVersion) useRegistryVersionStore.setState({ selectedVersion: next });

		if (keys.some((key) => params.has(key))) {
			keys.forEach((key) => params.delete(key));
			const search = params.toString();
			void navigate(
				{ pathname: location.pathname, search: search ? `?${search}` : '', hash: location.hash },
				{ replace: true },
			);
		}
	}, [status, location.pathname, location.search, location.hash, navigate]);
}
