import {
	isExactRegistryVersion,
	isRegistryComponentId,
	type RegistryReleaseIndex,
	validateRegistryReleaseIndex,
} from '@shared/types/registry-manifest';

const codeCache = new Map<string, string>();
const blobRequests = new Map<string, Promise<string>>();
const indexRequests = new Map<string, Promise<RegistryReleaseIndex>>();
const componentRequests = new Map<string, Promise<string>>();

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function getJson(url: string): Promise<unknown> {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`Request to ${url} failed with ${response.status}.`);
	return response.json();
}

function registryKey(version: string, componentId: string): string {
	if (!isExactRegistryVersion(version)) throw new Error(`Invalid registry version "${version}".`);
	if (!isRegistryComponentId(componentId)) throw new Error(`Invalid registry component ID "${componentId}".`);
	return `${version}:${componentId}`;
}

function loadReleaseIndex(version: string): Promise<RegistryReleaseIndex> {
	let request = indexRequests.get(version);
	if (!request) {
		request = getJson(`/registry/releases/${version}.json`).then((value) =>
			validateRegistryReleaseIndex(value, version),
		);
		request.catch(() => indexRequests.delete(version));
		indexRequests.set(version, request);
	}
	return request;
}

function loadBlob(hash: string): Promise<string> {
	const cached = codeCache.get(hash);
	if (cached !== undefined) return Promise.resolve(cached);
	let request = blobRequests.get(hash);
	if (!request) {
		request = getJson(`/registry/blobs/${hash.slice(0, 2)}/${hash}.json`)
			.then((value) => {
				if (!isRecord(value) || typeof value['content'] !== 'string') {
					throw new Error(`Registry blob ${hash} is invalid.`);
				}
				codeCache.set(hash, value['content']);
				return value['content'];
			})
			.finally(() => blobRequests.delete(hash));
		blobRequests.set(hash, request);
	}
	return request;
}

export const codeLoaderService = {
	loadComponentCode(version: string, componentId: string): Promise<string> {
		let key: string;
		try {
			key = registryKey(version, componentId);
		} catch (error) {
			return Promise.reject(error);
		}
		let request = componentRequests.get(key);
		if (!request) {
			request = loadReleaseIndex(version)
				.then((index) => {
					const hash = index.files[componentId];
					if (!hash) throw new Error(`Component "${componentId}" is unavailable for registry ${version}.`);
					return loadBlob(hash);
				})
				.finally(() => componentRequests.delete(key));
			componentRequests.set(key, request);
		}
		return request;
	},

	preloadComponents(
		version: string,
		componentIds: string[],
		isAvailable: (componentId: string) => boolean = () => true,
	): void {
		if (typeof window === 'undefined' || !isExactRegistryVersion(version)) return;
		for (const componentId of componentIds) {
			if (!isAvailable(componentId)) continue;
			this.loadComponentCode(version, componentId).catch(() => undefined);
		}
	},
};
