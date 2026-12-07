import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

export function FieldSlider() {
	const [sliderValue, setSliderValue] = useState([500]);
	return (
		<div>
			<FieldSet>
				<FieldGroup>
					<Field>
						<FieldLabel htmlFor="field-slider-price">Price Range</FieldLabel>
						<FieldDescription>Set your budget range ($0 - {sliderValue}).</FieldDescription>
						<Slider id="field-slider-price" max={1000} step={10} value={sliderValue} onValueChange={setSliderValue} />
					</Field>
				</FieldGroup>
			</FieldSet>
		</div>
	);
}
