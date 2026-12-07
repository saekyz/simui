import { ColorAdjustmentControls, ColorPicker, ColorValueEditor } from '@/components/sim/color-picker';
import { useState } from 'react';

export function ColorPicker05() {
	const [value, setValue] = useState('#404040');
	return (
		<div>
			<ColorPicker className="w-78 gap-3 rounded-xl p-[15px]" value={value} onValueChange={setValue} format={'hex'}>
				<ColorAdjustmentControls
					className="items-start **:data-[slot=slider-thumb]:size-5"
					eyeDropperVariant="outline"
				/>
				<ColorValueEditor className="gap-0 [&>label]:sr-only" showFormat={false} />
			</ColorPicker>
		</div>
	);
}
