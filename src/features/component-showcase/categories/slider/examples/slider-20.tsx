import { SimSlider } from '@/components/sim/slider';
import { useState } from 'react';

const min = 0;
const max = 1000;

export function Slider20() {
	const [value, setValue] = useState([90]);
	return (
		<div className="w-full">
			<SimSlider
				label="Width"
				min={min}
				max={max}
				step={1}
				ngModel={value}
				onChange={(e) => {
					const event = e.target.value;
					setValue(event);
				}}
			/>
		</div>
	);
}
