import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { sliderComponents } from './slider.registry';

export function SliderPage() {
	return (
		<>
			<ComponentHeader
				name="Slider"
				description="Sliders enable users to choose values from a continuous range. They provide an intuitive way to adjust settings or filter content dynamically."
			/>
			<PageGrid components={sliderComponents} />
		</>
	);
}
