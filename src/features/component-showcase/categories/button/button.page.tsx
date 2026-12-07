import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { buttonComponents } from './button.registry';

export function ButtonPage() {
	return (
		<>
			<ComponentHeader name="Button" description="A button is a graphic element that triggers an action when clicked" />
			<div className="mt-[50px] mb-[50px] flex flex-col items-center justify-center">
				<div className="text-display-lg font-bold">Button</div>
				<div className="text-muted-foreground text-lg" />
			</div>
			<PageGrid components={buttonComponents} />
		</>
	);
}
