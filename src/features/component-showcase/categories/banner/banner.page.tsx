import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { bannerComponents } from './banner.registry';

export function BannerPage() {
	return (
		<>
			<ComponentHeader
				name="Banner"
				description="A banner is a graphic image that typically spans the width of a website and is a prime location to communicate a message"
			/>
			<PageGrid components={bannerComponents} />
		</>
	);
}
