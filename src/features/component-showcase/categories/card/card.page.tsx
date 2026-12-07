import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { cardComponents } from './card.registry';

export function CardPage() {
	return (
		<>
			<ComponentHeader
				name="Card"
				description="Cards are a flexible and extensible content container. It includes options for headers and footers, a wide variety of content, contextual background colors, and powerful display options."
			/>
			<PageGrid components={cardComponents} />
		</>
	);
}
